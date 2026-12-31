//! As trilhas do grafo, pela regra do VS Code: cada pai ganha uma trilha, e as que esperam o mesmo commit se juntam nele.
use std::collections::HashMap;

use serde::{Deserialize, Serialize};

#[derive(Clone, Default, Deserialize, Serialize)]
pub struct Commit {
    pub id: String,
    #[serde(default, skip_serializing)]
    pub parents: Vec<String>,
    pub summary: String,
    pub author: String,
    pub time: String,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub refs: Vec<Ref>,
}

#[derive(Clone, Deserialize, Serialize)]
pub struct Ref {
    pub name: String,
    /// `branch`, `remote` ou `tag`.
    pub kind: String,
}

/// As pontas que têm cor própria.
#[derive(Clone, Default, Deserialize, Serialize)]
#[serde(default)]
pub struct Tips {
    pub head: Option<String>,
    pub branch: Option<String>,
    pub upstream: Option<String>,
    pub base: Option<String>,
}

/// `Top` chega ao commit por cima, `Bottom` sai dele por baixo e `Through` passa ao lado.
#[derive(Clone, Copy, Debug, PartialEq, Serialize)]
#[serde(rename_all = "lowercase")]
pub enum Part {
    Top,
    Bottom,
    Through,
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize)]
#[serde(rename_all = "lowercase")]
pub enum Kind {
    Head,
    Merge,
    Commit,
}

/// Um traço de uma linha: da coluna `0` à `1`, com a parte e a cor.
#[derive(Clone, Copy, Debug, PartialEq, Serialize)]
pub struct Line(pub usize, pub usize, pub Part, pub usize);

#[derive(Debug, Serialize)]
pub struct Row {
    pub column: usize,
    pub color: usize,
    pub kind: Kind,
    pub lines: Vec<Line>,
    /// As cores das trilhas que seguem para a linha de baixo, da esquerda para a direita.
    pub below: Vec<usize>,
}

/// Cores 0 a 2: a branch atual, a remota dela e a principal. Da 3 em diante, as outras, em rodízio.
const FIRST_LANE_COLOR: usize = 3;
const LANE_COLORS: usize = 5;

#[derive(Clone, Copy)]
struct Lane<'a> {
    /// O commit que ela espera.
    id: &'a str,
    color: usize,
}

pub fn layout(commits: &[Commit], tips: &Tips) -> Vec<Row> {
    let mut used = 0;
    let mut next = || {
        used += 1;
        FIRST_LANE_COLOR + (used - 1) % LANE_COLORS
    };
    let by_id: HashMap<&str, &Commit> = commits.iter().map(|commit| (commit.id.as_str(), commit)).collect();
    let own = |id: &str| {
        if tips.head.as_deref() == Some(id) {
            return Some(0);
        }
        let refs = &by_id.get(id)?.refs;
        [("branch", &tips.branch), ("remote", &tips.upstream), ("remote", &tips.base)]
            .into_iter()
            .position(|(kind, name)| name.as_ref().is_some_and(|name| refs.iter().any(|r| r.kind == kind && r.name == *name)))
    };

    let mut lanes: Vec<Lane> = Vec::new();
    let mut rows = Vec::with_capacity(commits.len());
    for commit in commits {
        let at = lanes.iter().position(|lane| lane.id == commit.id);
        let column = at.unwrap_or(lanes.len());
        let color = own(&commit.id).unwrap_or_else(|| at.map_or_else(&mut next, |at| lanes[at].color));
        let (mut lines, mut below) = (Vec::new(), Vec::<Lane>::new());
        let mut parents = commit.parents.iter().map(String::as_str);
        // O primeiro pai segue na trilha do commit; sem ela, ganha uma no fim.
        let mut first = parents.next();
        let has_parent = first.is_some();
        for (i, lane) in lanes.iter().enumerate() {
            if lane.id != commit.id {
                lines.push(Line(i, below.len(), Part::Through, lane.color));
                below.push(*lane);
                continue;
            }
            lines.push(Line(i, column, Part::Top, lane.color));
            below.extend(first.take().map(|id| Lane { id, color }));
        }
        below.extend(first.map(|id| Lane { id, color }));
        if has_parent {
            lines.push(Line(column, column, Part::Bottom, color));
        }
        for id in parents {
            let color = own(id).unwrap_or_else(&mut next);
            lines.push(Line(column, below.len(), Part::Bottom, color));
            below.push(Lane { id, color });
        }
        lanes = below;
        let kind = if tips.head.as_ref() == Some(&commit.id) {
            Kind::Head
        } else if commit.parents.len() > 1 {
            Kind::Merge
        } else {
            Kind::Commit
        };
        rows.push(Row { column, color, kind, lines, below: lanes.iter().map(|lane| lane.color).collect() });
    }
    rows
}

#[cfg(test)]
mod tests {
    use super::Part::*;
    use super::*;

    fn commit(id: &str, parents: &[&str]) -> Commit {
        Commit { id: id.into(), parents: parents.iter().map(|p| p.to_string()).collect(), ..Commit::default() }
    }

    fn with_ref(commit: Commit, kind: &str, name: &str) -> Commit {
        Commit { refs: vec![Ref { name: name.into(), kind: kind.into() }], ..commit }
    }

    fn head(id: &str) -> Tips {
        Tips { head: Some(id.into()), ..Tips::default() }
    }

    #[test]
    fn um_historico_reto_usa_uma_trilha_so_que_acaba_no_primeiro_commit() {
        let rows = layout(&[commit("c", &["b"]), commit("b", &["a"]), commit("a", &[])], &head("c"));
        assert_eq!(rows.iter().map(|r| (r.column, r.color, r.kind)).collect::<Vec<_>>(), [(0, 0, Kind::Head), (0, 0, Kind::Commit), (0, 0, Kind::Commit)]);
        assert_eq!(rows[0].lines, [Line(0, 0, Bottom, 0)]);
        assert_eq!(rows[2].lines, [Line(0, 0, Top, 0)]);
        assert!(rows[2].below.is_empty());
    }

    #[test]
    fn o_merge_abre_uma_trilha_para_o_segundo_pai_e_as_duas_se_juntam_na_origem() {
        let rows = layout(&[commit("m", &["b", "x"]), commit("x", &["a"]), commit("b", &["a"]), commit("a", &[])], &head("m"));
        assert_eq!(rows[0].lines, [Line(0, 0, Bottom, 0), Line(0, 1, Bottom, 3)]);
        assert_eq!((rows[1].column, rows[1].color), (1, 3));
        assert_eq!(rows[2].lines, [Line(0, 0, Top, 0), Line(1, 1, Through, 3), Line(0, 0, Bottom, 0)]);
        assert_eq!(rows[3].lines, [Line(0, 0, Top, 0), Line(1, 0, Top, 3)]);
        assert_eq!(layout(&[commit("m", &["b", "x"])], &Tips::default())[0].kind, Kind::Merge);
    }

    #[test]
    fn a_linha_de_baixo_comeca_onde_a_de_cima_terminou() {
        let rows = layout(&[commit("p", &[]), commit("m", &["b", "x"]), commit("s", &["b"]), commit("x", &[]), commit("b", &[])], &Tips::default());
        for pair in rows.windows(2) {
            let starts: Vec<_> = pair[1].lines.iter().filter(|line| line.2 != Bottom).map(|line| (line.0, line.3)).collect();
            assert_eq!(starts, pair[0].below.iter().copied().enumerate().collect::<Vec<_>>());
        }
    }

    #[test]
    fn a_branch_atual_a_remota_dela_e_a_principal_tem_cor_propria() {
        let commits = [
            with_ref(commit("c", &["b"]), "branch", "tela"),
            with_ref(commit("d", &["a"]), "remote", "origin/develop"),
            with_ref(commit("b", &["a"]), "remote", "origin/tela"),
            commit("a", &[]),
        ];
        let tips = Tips { head: Some("c".into()), branch: Some("tela".into()), upstream: Some("origin/tela".into()), base: Some("origin/develop".into()) };
        assert_eq!(layout(&commits, &tips).iter().map(|row| row.color).collect::<Vec<_>>(), [0, 2, 1, 1]);
    }
}
