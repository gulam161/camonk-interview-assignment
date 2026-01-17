import { useState } from 'react';
import { useBlogs } from '../hooks/useBlogs';
import BlogList from '../components/BlogList';
import BlogDetail from '../components/BlogDetail';
import BlogForm from '../components/BlogForm';
import Hero from '../components/Hero';
import { Button } from '../components/ui/button';
import { Icon } from '@iconify/react';

import Footer from '../components/Footer';

export default function BlogPage() {
    const { data: blogs, isLoading, isError } = useBlogs();
    const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);
    const [isFormOpen, setIsFormOpen] = useState(false);

    // Auto-select first blog on load if none selected
    if (!selectedBlogId && blogs && blogs.length > 0) {
        setSelectedBlogId(blogs[0].id);
    }

    if (isError) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen text-destructive space-y-4">
                <Icon icon="mdi:alert-circle" className="text-5xl" />
                <h2 className="text-2xl font-bold">Failed to load blogs</h2>
                <Button onClick={() => window.location.reload()}>Retry</Button>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-[#F8F9FB]">
            {/* Hero Section */}
            <Hero />

            <div className="container mx-auto p-10">
                <div className="flex justify-end mb-8">
                    <Button onClick={() => setIsFormOpen(true)} className="bg-primary hover:bg-primary/90 text-white rounded-lg px-6 flex gap-2 h-10 font-bold text-xs">
                        <Icon icon="mdi:plus" className="text-lg" /> CREATE BLOG
                    </Button>
                </div>

                {/* Main Content: Split Panel */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 overflow-hidden">
                    {/* Left Panel: Blog List */}
                    <div className="col-span-1 overflow-y-auto">
                        <h2 className="text-lg font-bold mb-2">Latest Articles</h2>
                        <BlogList
                            blogs={blogs || []}
                            isLoading={isLoading}
                            selectedId={selectedBlogId}
                            onSelect={setSelectedBlogId}
                        />
                    </div>

                    {/* Right Panel: Detail View */}
                    <div className="col-span-2 overflow-y-auto min-h-[800px]">
                        {selectedBlogId ? (
                            <BlogDetail id={selectedBlogId} />
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-muted-foreground space-y-4">
                                <Icon icon="mdi:book-open-variant" className="text-4xl" />
                                <p>Select a blog to read</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <Footer />

            {/* Create Blog Form Modal */}
            <BlogForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
        </div>
    );
}
