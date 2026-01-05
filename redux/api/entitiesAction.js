const entitiesAction = (builder, Entity, url) => ({
  [`get${Entity}`]: builder.query({
    query: () => ({
      url,
      method: 'GET',
    }),
    transformResponse: response => response?.reverse(),
  }),
  [`get${Entity}ById`]: builder.query({
    query: ({ id }) => ({
      url: `${url}/${id}`,
      method: 'GET',
    }),
    providesTags: () => [`get${Entity}ById`],
  }),
  [`create${Entity}`]: builder.mutation({
    query: ({ body }) => ({
      url,
      method: 'POST',
      body,
    }),
  }),
  [`update${Entity}`]: builder.mutation({
    query: ({ id, body }) => ({
      url: `${url}/${id}`,
      method: 'PUT',
      body,
    }),
    invalidatesTags: [`get${Entity}ById`],
  }),
  [`delete${Entity}`]: builder.mutation({
    query: ({ id }) => ({
      url: `${url}/${id}`,
      method: 'DELETE',
    }),
  }),
});

export default entitiesAction;
