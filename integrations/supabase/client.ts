export const supabase = {
  functions: {
    invoke: async (_name: string, _options?: { body?: unknown }) => ({
      data: null,
      error: null,
    }),
  },
};
