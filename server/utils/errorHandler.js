// Error handler utility
export const handleOpenAIError = (error) => {
  if (error.status === 429) {
    if (error.code === 'insufficient_quota') {
      return {
        error: "API quota exceeded",
        message: "Your OpenAI API quota has been exceeded. Please check your billing and add credits to your account.",
        type: "quota_exceeded"
      };
    } else {
      return {
        error: "Rate limit exceeded",
        message: "Too many requests. Please wait a moment and try again.",
        type: "rate_limit"
      };
    }
  } else if (error.status === 401) {
    return {
      error: "Invalid API key",
      message: "Your OpenAI API key is invalid. Please check your .env file.",
      type: "invalid_key"
    };
  } else if (error.status === 500 || error.status === 503) {
    return {
      error: "OpenAI service error",
      message: "OpenAI service is temporarily unavailable. Please try again later.",
      type: "service_error"
    };
  } else if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
    return {
      error: "Network error",
      message: "Unable to connect to OpenAI API. Please check your internet connection.",
      type: "network_error"
    };
  } else {
    return {
      error: "API error",
      message: error.message || "An unexpected error occurred. Please try again.",
      type: "unknown_error"
    };
  }
};

