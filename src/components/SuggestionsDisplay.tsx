interface APIResponse {
  candidateName: string;
  overallMatchPercentage: number;
  summary: string;
  matchedSkills: string[];
  missingSkills: string[];
  weakSkills: string[];
  suggestedImprovements: string[];
  recommendedAdditions: string[];
  recommendedRemovals: string[];
  resumeFeedback: {
    clarity: string;
    structure: string;
    formatting: string;
    tone: string;
  };
}

interface SuggestionsDisplayProps {
  apiResponse: APIResponse | null;
  isLoading: boolean;
  hasData: boolean;
}

export function SuggestionsDisplay({
  apiResponse,
  isLoading,
  hasData,
}: SuggestionsDisplayProps) {
  if (!hasData) {
    return (
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-2">
            AI Analysis
          </h2>
          <p className="text-sm text-muted-foreground">
            Upload your resume and add a job description to get personalized
            analysis
          </p>
        </div>

        <div className="flex items-center justify-center h-64 border-2 border-dashed border-border rounded-lg">
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center w-12 h-12 mx-auto bg-muted rounded-full">
              <svg
                className="w-6 h-6 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                Ready to analyze your resume
              </p>
              <p className="text-xs text-muted-foreground">
                Get AI-powered analysis to improve your resume alignment
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-2">
            AI Analysis
          </h2>
          <p className="text-sm text-muted-foreground">
            Analyzing your resume and job description...
          </p>
        </div>

        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-lg p-4 animate-pulse"
            >
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 bg-muted rounded"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                  <div className="h-3 bg-muted rounded w-full"></div>
                  <div className="h-3 bg-muted rounded w-2/3"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!apiResponse) {
    return null;
  }

  return (
    <div className="space-y-4 pb-3">
      <h2 className="text-lg font-semibold text-foreground mb-2">
        Resume Analysis
      </h2>
      {/* Header with Match Score */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            {/* <h2 className="text-lg font-semibold text-foreground">
              Resume Analysis
            </h2> */}
            <span className="text-sm text-muted-foreground">•</span>
            <p className="text-md font-bold text-muted-foreground">
              {apiResponse?.candidateName}
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">
              {apiResponse?.overallMatchPercentage}%
            </div>
            <div className="text-xs text-muted-foreground">Match Score</div>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{apiResponse?.summary}</p>
      </div>

      {/* Skills Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Matched Skills */}
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            Matched Skills ({apiResponse?.matchedSkills?.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {apiResponse?.matchedSkills?.map((skill, index) => (
              <span
                key={index}
                className="px-2 py-1 rounded-full text-xs font-medium !bg-green-200 !text-green-800 dark:bg-green-900/40 dark:text-green-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Missing Skills */}
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center">
            <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
            Missing Skills ({apiResponse?.missingSkills?.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {apiResponse?.missingSkills?.map((skill, index) => (
              <span
                key={index}
                className="px-2 py-1 rounded-full text-xs font-medium !bg-red-200 !text-red-800 dark:bg-red-900/40 dark:text-red-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Weak Skills */}
      {apiResponse?.weakSkills?.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center">
            <div className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></div>
            Areas for Improvement ({apiResponse?.weakSkills?.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {apiResponse.weakSkills.map((skill, index) => (
              <span
                key={index}
                className="px-2 py-1 rounded-full text-xs font-medium !bg-yellow-200 !text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Suggested Improvements */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center">
          <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
          Suggested Improvements
        </h3>
        <div className="space-y-2">
          {apiResponse?.suggestedImprovements?.map((improvement, index) => (
            <div key={index} className="flex items-start space-x-2">
              <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-muted-foreground">{improvement}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Additions */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center">
          <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
          Recommended Additions
        </h3>
        <div className="space-y-2">
          {apiResponse?.recommendedAdditions?.map((addition, index) => (
            <div key={index} className="flex items-start space-x-2">
              <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-muted-foreground">{addition}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Resume Feedback */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center">
          <div className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></div>
          Resume Feedback
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <h4 className="text-xs font-medium text-foreground mb-1">
              Clarity
            </h4>
            <p className="text-xs text-muted-foreground">
              {apiResponse?.resumeFeedback?.clarity}
            </p>
          </div>
          <div>
            <h4 className="text-xs font-medium text-foreground mb-1">
              Structure
            </h4>
            <p className="text-xs text-muted-foreground">
              {apiResponse?.resumeFeedback?.structure}
            </p>
          </div>
          <div>
            <h4 className="text-xs font-medium text-foreground mb-1">
              Formatting
            </h4>
            <p className="text-xs text-muted-foreground">
              {apiResponse?.resumeFeedback?.formatting}
            </p>
          </div>
          <div>
            <h4 className="text-xs font-medium text-foreground mb-1">Tone</h4>
            <p className="text-xs text-muted-foreground">
              {apiResponse?.resumeFeedback?.tone}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
