/**
 * Release identity supplied by the versioned Windows Setup workflow.
 * Local development builds identify themselves as unversioned.
 */
export const BUILD_RELEASE_LABEL =
  import.meta.env.VITE_MOKU_RELEASE_LABEL?.trim() || "Moku Next · build de desenvolvimento sem release";
