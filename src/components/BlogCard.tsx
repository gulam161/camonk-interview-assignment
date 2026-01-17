import type { Blog } from '../types/blog';
import { Card, CardContent } from './ui/card';
import { Icon } from '@iconify/react';
import { cn } from '../lib/utils';
import { formatRelativeTime, getCategoryIcon } from '../lib/blog-utils';

interface BlogCardProps {
    blog: Blog;
    isSelected: boolean;
    onClick: () => void;
}

export default function BlogCard({ blog, isSelected, onClick }: BlogCardProps) {
    const mainCategory = blog.category[0] || 'GENERAL';
    const tag = blog.category[1] || blog.category[0];

    return (
        <Card
            className={cn(
                "cursor-pointer transition-all  border-l-3",
                isSelected ? "border-l-primary" : "border-l-transparent"
            )}
            onClick={onClick}
        >
            {/* Active Side Border */}
            {/* {isSelected && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary z-10" />
            )} */}

            <CardContent className="p-4 space-y-2">
                {/* Meta Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-primary/90 font-bold">
                        <Icon icon={getCategoryIcon(mainCategory)} className="opacity-80" />
                        <span className="uppercase tracking-wide text-[12px]">{mainCategory}</span>
                    </div>
                    <span className="text-[10px] text-gray-400 font-medium tracking-wide">
                        {formatRelativeTime(blog.date)}
                    </span>
                </div>

                {/* Title */}
                <h3 className={cn(
                    "text-lg font-bold leading-tight transition-colors pr-2 text-gray-800",
                )}>
                    {blog.title}
                </h3>

                {/* Blurb */}
                <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
                    {blog.description}
                </p>

                {/* Tag Pill */}
                <p className="w-fit px-4 py-1 rounded-full text-[12px] font-medium capitalize text-[#7C3AED] bg-[#7C3AED]/5">
                    {tag}
                </p>
            </CardContent>
        </Card>
    );
}
