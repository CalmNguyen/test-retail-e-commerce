export type StepItem = {
  title: string;
  description?: string;
};

export type StepsGuideModel = {
  title: string;
  subtitle?: string;
  steps: StepItem[];
  tip?: React.ReactNode;
};

export interface StepsGuideProps {
  model: StepsGuideModel;
  className?: string;
  titleAs?: "h2" | "h3";
}