import React from 'react';

const ConversionProgressIndicator = ({ 
  currentStep = 1, 
  totalSteps = 3, 
  stepLabels = ['Info', 'Preferences', 'Confirm'],
  onStepClick 
}) => {
  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full mb-6">
      {/* Progress Bar */}
      <div className="relative mb-4">
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-smooth"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        
        {/* Step Indicators */}
        <div className="flex justify-between absolute -top-1 w-full">
          {Array.from({ length: totalSteps }, (_, index) => {
            const stepNumber = index + 1;
            const isActive = stepNumber === currentStep;
            const isCompleted = stepNumber < currentStep;
            
            return (
              <button
                key={stepNumber}
                onClick={() => onStepClick && onStepClick(stepNumber)}
                disabled={stepNumber > currentStep}
                className={`w-4 h-4 rounded-full border-2 transition-smooth ${
                  isCompleted
                    ? 'bg-primary border-primary'
                    : isActive
                    ? 'bg-white border-primary' :'bg-white border-muted-foreground'
                } ${onStepClick ? 'cursor-pointer hover:scale-110' : ''} ${
                  stepNumber > currentStep ? 'cursor-not-allowed opacity-50' : ''
                }`}
              >
                {isCompleted && (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
      {/* Step Labels */}
      <div className="flex justify-between text-sm">
        {stepLabels?.map((label, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;
          
          return (
            <span
              key={stepNumber}
              className={`font-medium transition-smooth ${
                isCompleted || isActive
                  ? 'text-primary' :'text-text-secondary'
              }`}
            >
              {label}
            </span>
          );
        })}
      </div>
      {/* Step Counter */}
      <div className="text-center mt-3">
        <span className="text-sm text-text-secondary">
          Step {currentStep} of {totalSteps}
        </span>
      </div>
    </div>
  );
};

export default ConversionProgressIndicator;