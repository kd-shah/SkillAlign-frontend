import { useEffect, useState } from "react";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Header } from "./components/Header";
import { ResumeUpload } from "./components/ResumeUpload";
import { JobDescriptionInput } from "./components/JobDescriptionInput";
import { SuggestionsDisplay } from "./components/SuggestionsDisplay";
import "./App.css";

function App() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [apiResponse, setApiResponse] = useState<any>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileUpload = (file: File | null) => {
    setUploadedFile(file);
    // Clear API response when file changes
    setApiResponse(null);
  };

  const handleJobDescriptionChange = (description: string) => {
    setJobDescription(description);
  };

  const handleAnalyze = async () => {
    // If there's already an API response, reset everything
    if (apiResponse) {
      setApiResponse(null);
      setUploadedFile(null);
      setJobDescription("");
      setFileName(null);
      localStorage.removeItem("sessionId");
      return;
    }

    if (!uploadedFile || !jobDescription.trim()) {
      alert(
        "Please upload a resume and add a job description before analyzing."
      );
      return;
    }

    setIsAnalyzing(true);

    try {
      const formData = new FormData();
      formData.append("file", uploadedFile);
      formData.append("jobDescription", jobDescription);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/evaluation/evaluate`,
        {
          method: "POST",
          body: formData,
        }
      );

      console.log(response);
      const data = await response.json();
      console.log(data);

      // Parse the stringified JSON message
      const parsedMessage = data.evaluation;
      localStorage.setItem("sessionId", data.sessionId);
      setApiResponse(parsedMessage);
    } catch (error) {
      console.error("Error analyzing resume:", error);
      alert("Error analyzing resume. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const hasData = uploadedFile && jobDescription.trim();

  useEffect(() => {
    const fetchEvaluation = async () => {
      const sessionId = localStorage.getItem("sessionId");
      if (!sessionId || sessionId === "null" || sessionId === "undefined")
        return;

      try {
        const response = await fetch(
          `${
            import.meta.env.VITE_API_URL
          }/api/evaluation/fetch-evaluation/${sessionId}`,
          {
            method: "GET",
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        setApiResponse(data.evaluation);
        setJobDescription(data.jobDescription);
        setFileName(data.fileName);
      } catch (error) {
        console.error("Error fetching evaluation:", error);
      }
    };

    fetchEvaluation();
  }, []);

  const handleReset = () => {
    setApiResponse(null);
    setUploadedFile(null);
    setJobDescription("");
    setFileName(null);

    localStorage.removeItem("sessionId");
  };

  return (
    <ThemeProvider>
      <div className="w-screen h-screen w-full bg-background dark:bg-background text-foreground transition-colors duration-200 xl:overflow-hidden">
        <Header />

        <main className="h-[calc(100vh-4rem)] py-6 xl:overflow-hidden">
          <div className="w-full px-6 h-full">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 h-full">
              {/* Left Column - Input (1/3 on xl screens) */}
              <div className="xl:col-span-1 space-y-4 xl:h-full xl:overflow-hidden">
                <ResumeUpload
                  onFileUpload={handleFileUpload}
                  uploadedFile={uploadedFile}
                  fileName={fileName}
                />

                <JobDescriptionInput
                  jobDescription={jobDescription}
                  onJobDescriptionChange={handleJobDescriptionChange}
                />

                {/* Simple Analyze Button */}
                {!apiResponse && (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleAnalyze();
                    }}
                    disabled={!hasData || isAnalyzing}
                    className="w-full bg-[var(--color-primary)] and text-[var(--color-primary-foreground)] px-4 py-3 rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                  >
                    {isAnalyzing ? "Analyzing..." : "Analyze Resume"}
                  </button>
                )}

                {apiResponse && (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleReset();
                    }}
                    className="w-full bg-[var(--color-primary)] and text-[var(--color-primary-foreground)] px-4 py-3 rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Right Column - Simple Message until API response */}
              <div className="xl:col-span-2 xl:h-full xl:overflow-y-auto custom-scrollbar">
                {isAnalyzing ? (
                  <div>
                    <h2 className="text-lg font-semibold text-foreground mb-2">
                      Resume Analysis
                    </h2>
                    <div className="bg-card border border-border rounded-lg p-6">
                      <div className="text-center space-y-3">
                        <div className="flex items-center justify-center w-12 h-12 mx-auto bg-primary/10 rounded-full">
                          <svg
                            className="w-6 h-6 text-primary animate-spin"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-foreground mb-1">
                            Analyzing Your Resume
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Our AI is comparing your resume with the job
                            description...
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : apiResponse ? (
                  <SuggestionsDisplay
                    apiResponse={apiResponse}
                    isLoading={false}
                    hasData={true}
                  />
                ) : (
                  <div>
                    <h2 className="text-lg font-semibold text-foreground mb-2">
                      Resume Analysis
                    </h2>
                    <div className="bg-card border border-border rounded-lg p-6">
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
                          <h3 className="text-lg font-semibold text-foreground mb-1">
                            Ready for Analysis
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Upload your resume and add a job description, then
                            click "Analyze Resume" to get AI-powered
                            suggestions.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
