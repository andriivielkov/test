import { createApi, fetchBaseQuery, retry } from '@reduxjs/toolkit/query/react';

import { API } from 'config';
import entitiesAction from 'redux/api/entitiesAction';

const baseQuery = retry(
  fetchBaseQuery({
    baseUrl: API.APP_URL,
    // code ...
  })
);

const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);
  // code ...
  return result;
};

const defaultApi = createApi({
  reducerPath: 'defaultApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    // code ...
],
  endpoints: builder => ({
    ...entitiesAction(builder, 'Teams', 'team'),
    ...entitiesAction(builder, 'Products', 'product'),
    ...entitiesAction(builder, 'Blacklist', 'denied-number'),
  }),
});

export default defaultApi;
