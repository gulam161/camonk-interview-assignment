import { useBlog } from '../hooks/useBlogs';
import { Skeleton } from './ui/skeleton';
import { Icon } from '@iconify/react';
import { Button } from './ui/button';

interface BlogDetailProps {
    id: number;
}

export default function BlogDetail({ id }: BlogDetailProps) {
    const { data: blog, isLoading, isError } = useBlog(id);

    if (isLoading) {
        return (
            <div className="p-8 space-y-6">
                <Skeleton className="h-[400px] w-full rounded-2xl" />
                <Skeleton className="h-10 w-3/4" />
                <div className="space-y-4">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                </div>
            </div>
        );
    }

    if (isError || !blog) {
        return (
            <div className="flex items-center justify-center h-full text-destructive">
                Failed to load blog detail.
            </div>
        );
    }

    return (
        <article className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 border bg-card text-card-foreground transition-all shadow hover:shadow-md rounded-xl">
            <div className="relative aspect-video overflow-hidden rounded-t-xl">
                <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="object-fill w-full h-full"
                />
            </div>
            <div className='px-8 pb-8 space-y-4'>
                <div className="space-y-4">
                    <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-primary">
                        <span>{blog.category[0]}</span>
                        <span className="text-muted-foreground">•</span>
                        <span className="text-muted-foreground">5 MIN READ</span>
                    </div>

                    <h1 className="text-4xl font-bold tracking-tight lg:text-5xl text-foreground leading-tight">
                        {blog.title}
                    </h1>

                    <Button className="bg-primary hover:bg-primary/90 rounded-lg flex gap-2 px-6 h-10 font-bold text-xs">
                        <Icon icon="mdi:share-variant" className="text-base" />
                        SHARE ARTICLE
                    </Button>

                    {/* Stats Panel */}
                    <div className="grid grid-cols-3 divide-x border rounded-xl bg-muted/5 py-4 mt-8">
                        <div className="px-6 space-y-1">
                            <span className="text-[10px] font-bold text-muted-foreground uppercase">Category</span>
                            <p className="text-xs font-bold">{blog.category.join(' & ')}</p>
                        </div>
                        <div className="px-6 space-y-1">
                            <span className="text-[10px] font-bold text-muted-foreground uppercase">Read Time</span>
                            <p className="text-xs font-bold">5 Mins</p>
                        </div>
                        <div className="px-6 space-y-1">
                            <span className="text-[10px] font-bold text-muted-foreground uppercase">Date</span>
                            <p className="text-xs font-bold">{new Date(blog.date).toLocaleDateString(undefined, {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                            })}</p>
                        </div>
                    </div>
                </div>

                <div className="prose prose-lg dark:prose-invert max-w-none">
                    <div className="whitespace-pre-wrap text-foreground leading-relaxed text-base font-normal">
                        {blog.content}
                    </div>
                </div>

                {/* Author Section */}
                <div className="pt-12 border-t mt-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-muted overflow-hidden">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Lucky" alt="Author" />
                        </div>
                        <div>
                            <p className="text-xs font-bold">Written by Arjun Mehta</p>
                            <p className="text-[10px] text-muted-foreground">Senior Financial Analyst</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 text-muted-foreground">
                        <button className="hover:text-primary transition-colors">
                            <Icon icon="mdi:thumb-up-outline" className="text-xl" />
                        </button>
                        <button className="hover:text-primary transition-colors">
                            <Icon icon="mdi:comment-outline" className="text-xl" />
                        </button>
                    </div>
                </div>
            </div>
        </article>
    );
}
