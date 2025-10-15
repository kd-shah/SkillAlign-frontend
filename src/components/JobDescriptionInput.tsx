interface JobDescriptionInputProps {
  jobDescription: string;
  onJobDescriptionChange: (description: string) => void;
}

export function JobDescriptionInput({
  jobDescription,
  onJobDescriptionChange,
}: JobDescriptionInputProps) {
  return (
    <div className="space-y-2">
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-2">
          Job Description
        </h2>
        <p className="text-sm text-muted-foreground">
          Paste the job description you want to align your resume with
        </p>
      </div>

      <div className="relative">
        <textarea
          value={jobDescription}
          onChange={(e) => onJobDescriptionChange(e.target.value)}
          placeholder="Paste the job description here..."
          className="
            w-full h-48 px-3 py-2
            bg-background border border-input rounded-lg
            text-foreground placeholder:text-muted-foreground
            focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring
            resize-none
            transition-colors duration-200
          "
        />
        <div className="absolute bottom-3 right-3 text-xs text-muted-foreground">
          {jobDescription?.length} characters
        </div>
      </div>

      {jobDescription && (
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>Job description loaded successfully</span>
        </div>
      )}
    </div>
  );
}
