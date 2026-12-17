const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_USERNAME = 'Rahul-Aitla';
const REPO_OWNER = 'Rahul-Aitla';
const REPO_NAME = 'portfolio';

interface GitHubResponse {
  data?: {
    user: {
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
        };
      };
    };
  };
  errors?: Array<{ message: string }>;
}

interface RepoResponse {
  stargazers_count?: number;
}

export const fetchGitHubContributions = async (): Promise<number | null> => {
  if (!GITHUB_TOKEN) {
    return null;
  }

  try {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: `
        query {
          user(login: "${GITHUB_USERNAME}") {
            contributionsCollection {
              contributionCalendar {
                totalContributions
              }
            }
          }
        }
      `,
      }),
    });

    const data: GitHubResponse = await response.json();

    if (data.errors) {
      return null;
    }

    return data.data?.user?.contributionsCollection?.contributionCalendar?.totalContributions ?? null;
  } catch {
    return null;
  }
};

export const fetchRepoStars = async (): Promise<number | null> => {
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github.v3+json',
    };

    if (GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
    }

    const response = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`, {
      headers,
    });

    if (!response.ok) {
      return null;
    }

    const data: RepoResponse = await response.json();
    return data.stargazers_count ?? null;
  } catch {
    return null;
  }
};
