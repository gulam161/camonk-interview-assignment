import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { Blog, CreateBlogInput } from '../types/blog';

const API_URL = 'http://localhost:3001/blogs';

export const useBlogs = () => {
    return useQuery<Blog[]>({
        queryKey: ['blogs'],
        queryFn: async () => {
            const response = await fetch(API_URL);
            if (!response.ok) throw new Error('Failed to fetch blogs');
            return response.json();
        },
    });
};

export const useBlog = (id: number | null) => {
    return useQuery<Blog>({
        queryKey: ['blogs', id],
        queryFn: async () => {
            if (!id) throw new Error('No blog ID provided');
            const response = await fetch(`${API_URL}/${id}`);
            if (!response.ok) throw new Error('Failed to fetch blog');
            return response.json();
        },
        enabled: !!id,
    });
};

export const useCreateBlog = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (newBlog: CreateBlogInput) => {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...newBlog, date: new Date().toISOString() }),
            });
            if (!response.ok) throw new Error('Failed to create blog');
            return response.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
        },
    });
};
