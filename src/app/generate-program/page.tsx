"use client";

import TextProgramForm from "@/components/TextProgramForm";

const GenerateProgramPage = () => {
  return (
    <div className="flex flex-col min-h-screen text-foreground overflow-hidden pb-6 pt-24">
      <div className="container mx-auto px-4 h-full max-w-5xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold font-mono">
            <span>Generate Your </span>
            <span className="text-primary uppercase">Fitness Program</span>
          </h1>
          <p className="text-muted-foreground mt-2">
            Fill in your details and OpenRouter will create your personalized workout and diet plan
          </p>
        </div>

        <TextProgramForm />
      </div>
    </div>
  );
};

export default GenerateProgramPage;
