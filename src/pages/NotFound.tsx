import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Icon } from '@iconify/react';

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center space-y-6 animate-in fade-in zoom-in duration-500">
            <div className="bg-muted p-6 rounded-full">
                <Icon icon="mdi:alert-circle-outline" className="text-6xl text-muted-foreground" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight">404 - Page Not Found</h1>
            <p className="text-muted-foreground max-w-md mx-auto">
                Oops! The page you're looking for doesn't exist or has been moved.
            </p>
            <Button asChild className="rounded-xl px-8">
                <Link to="/">Go back home</Link>
            </Button>
        </div>
    );
}
