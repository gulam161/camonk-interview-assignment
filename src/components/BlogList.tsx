import type { Blog } from '../types/blog';
import BlogCard from './BlogCard';
import { Skeleton } from './ui/skeleton';

interface BlogListProps {
    blogs: Blog[];
    isLoading: boolean;
    selectedId: number | null;
    onSelect: (id: number) => void;
}

export default function BlogList({ blogs, isLoading, selectedId, onSelect }: BlogListProps) {
    if (isLoading) {
        return (
            <div className="p-4 space-y-4">
                {[1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="h-32 w-full rounded-xl" />
                ))}
            </div>
        );
    }

    return (
        <div className="p-4 space-y-4">
            {blogs.map((blog) => (
                <BlogCard
                    key={blog.id}
                    blog={blog}
                    isSelected={selectedId === blog.id}
                    onClick={() => onSelect(blog.id)}
                />
            ))}
            {blogs.length === 0 && (
                <div className="text-center py-10 text-muted-foreground">
                    No blogs found.
                </div>
            )}
        </div>
    );
}
