const ErrorMessage = ({
  message = "Something went wrong.",
  onRetry,
}) => {
  return (
    <div className="rounded-md border border-red-200 bg-red-50 p-4 text-center">
      <p className="text-sm text-red-600">
        {message}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 text-sm font-medium text-red-700 underline"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;