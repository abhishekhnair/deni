import React from 'react';
import { motion } from 'framer-motion';

const Skeleton = ({ className }) => (
  <div className={`bg-slate-800/50 animate-pulse rounded-2xl ${className}`} />
);

export const DashboardSkeleton = () => (
  <div className="space-y-8">
    <div className="flex justify-between items-center">
      <div className="space-y-2">
        <Skeleton className="w-48 h-8" />
        <Skeleton className="w-64 h-4" />
      </div>
      <Skeleton className="w-12 h-12 rounded-2xl" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-24" />)}
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <Skeleton className="lg:col-span-2 h-[400px]" />
      <Skeleton className="h-[400px]" />
    </div>
  </div>
);

export default Skeleton;
