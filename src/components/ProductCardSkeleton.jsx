import React from 'react';
import { cn } from '@/lib/utils';

const ProductCardSkeleton = ({ view = 'grid' }) => {
  if (view === 'list') {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm flex w-full mx-auto p-5 animate-pulse">
        <div className="w-1/4 h-48 bg-gray-200 rounded-lg"></div>
        <div className="p-5 flex flex-col flex-grow w-3/4">
          <div className="h-6 w-3/4 bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-1/2 bg-gray-200 rounded mb-4"></div>
          <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-5/6 bg-gray-200 rounded mb-4"></div>
          <div className="mt-auto flex items-end justify-between gap-4">
            <div className="h-8 w-1/4 bg-gray-200 rounded"></div>
            <div className="h-12 w-1/3 bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }
  
  if (view === 'detail') {
    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 py-8 sm:py-12 animate-pulse">
            <div className="h-6 w-32 bg-gray-200 rounded mb-8"></div>
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
                <div className="flex flex-col-reverse md:flex-row gap-4">
                <div className="flex md:flex-col gap-3">
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-200 rounded-xl"></div>
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-200 rounded-xl"></div>
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-200 rounded-xl"></div>
                </div>
                <div className="bg-gray-200 rounded-2xl w-full min-h-[400px] md:min-h-[550px]"></div>
                </div>
                <div className="flex flex-col">
                <div className="h-10 w-3/4 bg-gray-200 rounded mb-4"></div>
                <div className="h-6 w-1/2 bg-gray-200 rounded mb-6"></div>
                <div className="h-12 w-1/3 bg-gray-200 rounded mb-8"></div>
                 <div className="h-8 w-1/4 bg-gray-200 rounded mb-4"></div>
                 <div className="flex gap-4 mb-8">
                     <div className="h-14 w-24 bg-gray-200 rounded-lg"></div>
                     <div className="h-14 w-24 bg-gray-200 rounded-lg"></div>
                 </div>
                <div className="mt-auto space-y-4 pt-6 border-t">
                    <div className="h-12 w-48 bg-gray-200 rounded-full"></div>
                    <div className="h-16 w-full bg-gray-200 rounded-xl"></div>
                </div>
                </div>
            </div>
            </div>
        </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm flex flex-col w-[330px] mx-auto animate-pulse">
      <div className="relative aspect-[3/4] bg-gray-200"></div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="h-6 w-3/4 bg-gray-200 rounded mb-2"></div>
        <div className="h-4 w-1/2 bg-gray-200 rounded mb-4"></div>
        <div className="h-5 w-1/3 bg-gray-200 rounded mb-4"></div>
        <div className="mt-auto flex flex-col gap-4">
          <div className="h-8 w-1/4 bg-gray-200 rounded"></div>
          <div className="h-12 w-full bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;