import { ApolloClient, InMemoryCache, makeVar, HttpLink } from '@apollo/client';

export interface Post {
    id: string;
    title: string;
    body: string;
}

export const favoritePostsVar = makeVar<Post[]>([]);

export const client = new ApolloClient({
    link: new HttpLink({ uri: 'https://graphqlzero.almansi.me/api' }),
    cache: new InMemoryCache({
        typePolicies: {
            Query: {
                fields: {
                    posts: {
                        keyArgs: false,
                        merge(existing = { data: [] }, incoming) {
                            return {
                                ...incoming,
                                data: [...existing.data, ...incoming.data],
                            };
                        },
                    },
                },
            },
            Post: {
                keyFields: ["id"],
            }
        },
    }),
});
