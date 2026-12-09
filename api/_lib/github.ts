import { graphql } from "@octokit/graphql";

const githubTokens = [
  process.env.GITHUB_TOKEN_1,
  process.env.GITHUB_TOKEN_2,
  process.env.GITHUB_TOKEN_3,
  process.env.GITHUB_TOKEN_4,
  process.env.GITHUB_TOKEN_5,
].filter((token): token is string => Boolean(token));

let tokenIndex = 0;

function getToken(): string | undefined {
  if (githubTokens.length === 0) {
    return undefined;
  }
  const token = githubTokens[tokenIndex % githubTokens.length];
  tokenIndex++;
  return token;
}

const graphQL = (token?: string) =>
  graphql.defaults({
    headers: {
      ...(token ? { authorization: `token ${token}` } : {}),
    },
  });

export interface githubStats {
  totalCommits: number;
  totalPRs: number;
  totalIssues: number;
  totalStars: number;
  totalContributions: number;
  followers: number;
  rank: number;
}

const statsQuery = `
  query ($username: String!) {
    user(login: $username) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
        }
        commitContributionsByRepository {
          contributions {
            totalCount
          }
        }
      }
        repositories(ownerAffiliations: OWNER, isFork: false, first: 100) {
        edges {
          node {
            stargazerCount
          }
        }
      }
      pullRequests { totalCount }
      issues { totalCount }
      followers { totalCount }
    }
  }
`

interface statsResponse {
  user: {
    contributionsCollection: {
      contributionCalendar: {
        totalContributions: number;
      };
      commitContributionsByRepository: Array<{
        contributions: {
          totalCount: number;
        };
      }>;
    };
    repositories: {
      edges: Array<{
        node: {
          stargazerCount: number;
        };
      }>;
    };
    pullRequests: { totalCount: number };
    issues: { totalCount: number };
    followers: { totalCount: number };
  };
}

export async function fetchStats(username: string): Promise<githubStats | null> {
  const token = getToken();

  try {
    const data = await graphQL(token)<statsResponse>(statsQuery, { username });

    const totalStars = data.user.repositories.edges.reduce(
      (sum, edge) => sum + edge.node.stargazerCount, 0
    );

    const totalCommits = data.user.contributionsCollection.commitContributionsByRepository.reduce((sum, repo) => sum + repo.contributions.totalCount, 0);

    const totalContributions = data.user.contributionsCollection.contributionCalendar.totalContributions;

    const totalPRs = data.user.pullRequests.totalCount;

    const totalIssues = data.user.issues.totalCount;

    const followers = data.user.followers.totalCount;

    return {
      totalStars,
      totalCommits,
      totalPRs,
      totalIssues,
      totalContributions,
      followers,
      rank: 0,
    }
  } catch (error) {
    console.error(`Failed to fetch github stats for "${username}"`, error);
    return null;
  }
}

interface langsResponse {
  user: {
    repositories: {
      edges: Array<{
        node: {
          languages: {
            edges: Array<{
              node: { name: string };
              size: number;
            }>;
          };
        };
      }>;
    };
  };

}

const langQuery = `
  query ($username: String!) {
    user(login: $username) {
      repositories(ownerAffiliations: OWNER, isFork: false, first: 100) {
        edges {
          node {
            languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
              edges {
                node { name }
                size
              }
            }
          }
        }
      }
    }
  }
`

export type LanguageMap = Map<string, number>;

export async function fetchLanguages(username: string): Promise<LanguageMap | null> {
  const token = getToken();

  try {
    const data = await graphQL(token)<langsResponse>(langQuery, { username });

    const repoEdges = data.user.repositories.edges;

    const langMap = new Map<string, number>();
    repoEdges.forEach(edge => {
      for (const langEdge of edge.node.languages.edges) {
        const name = langEdge.node.name;
        const size = langEdge.size;

        langMap.set(name, (langMap.get(name) || 0) + size);
      }
    });

    return langMap;
  } catch (error) {
    console.error(`Failed to fetch languages for "${username}"`, error);
    return null;
  }
}

interface miniResponse {

}

export async function fetchMiniMetric(username: string, metric: string): Promise<number | undefined> {
  try {
    const stats = await fetchStats(username);
    if (!stats) {
      return undefined;
    }
    switch (metric) {
      case "stars":
        return stats.totalStars;
      case "commits":
        return stats.totalCommits;
      case "prs":
        return stats.totalPRs;
      case "issues":
        return stats.totalIssues;
      case "followers":
        return stats.followers;
      case "contributions":
        return stats.totalContributions;
      default:
        return undefined;
    }
  } catch (error) {
    console.error(`Failed to fetch stats for "${username}"`, error);
    return undefined;
  }
}


