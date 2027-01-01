import { FetchError } from "ofetch"

const getErrorMessage = (error: unknown): string => {
  if (error instanceof FetchError && error.data?.message) {
    return error.data.message
  }

  return "Something went wrong. Please try again."
}

export default getErrorMessage