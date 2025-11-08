import { cn } from '@/lib/utils';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import React from 'react';

const buttonVariants = cva(
	'inline-flex items-center justify-center rounded-lg text-sm font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 font-sans',
	{
		variants: {
			variant: {
				default: 'bg-burgundy text-white hover:bg-burgundy/90 shadow-sm hover:shadow-md hover:-translate-y-0.5',
				destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/90',
				outline:
          'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
				secondary:
          'bg-burgundy/10 text-burgundy hover:bg-burgundy hover:text-white',
				ghost: 'hover:bg-accent hover:text-accent-foreground',
				link: 'text-burgundy underline-offset-4 hover:underline font-semibold',
        success:
          'bg-green-600 text-white hover:bg-green-700',
			},
			size: {
				default: 'h-11 px-6 py-2',
				sm: 'h-10 rounded-lg px-4',
				lg: 'h-12 rounded-lg px-8 text-base',
				icon: 'h-11 w-11',
			},
		},
		defaultVariants: {
			variant: 'default',
			size: 'default',
		},
	},
);

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	const Comp = asChild ? Slot : 'button';
	return (
		<Comp
			className={cn(buttonVariants({ variant, size, className }))}
			ref={ref}
			{...props}
		/>
	);
});
Button.displayName = 'Button';

export { Button, buttonVariants };