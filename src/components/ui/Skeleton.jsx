import React from 'react';

export const Skeleton = ({ width = '100%', height = 16, radius = 8, style = {} }) => (
  <div
    className="skeleton"
    style={{ width, height, borderRadius: radius, ...style }}
  />
);

export const FreelancerCardSkeleton = () => (
  <div className="card-premium freelancer-card" style={{ padding: '1.25rem' }}>
    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
      <Skeleton width={56} height={56} radius={999} />
      <div style={{ flex: 1 }}>
        <Skeleton width="70%" height={18} style={{ marginBottom: 8 }} />
        <Skeleton width="50%" height={12} style={{ marginBottom: 6 }} />
        <Skeleton width="40%" height={12} />
      </div>
    </div>
    <Skeleton height={40} style={{ marginBottom: 12 }} />
    <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
      <Skeleton width={60} height={24} radius={999} />
      <Skeleton width={72} height={24} radius={999} />
      <Skeleton width={55} height={24} radius={999} />
    </div>
    <Skeleton width="100%" height={36} radius={999} />
  </div>
);

export const MissionCardSkeleton = () => (
  <div className="card-premium" style={{ overflow: 'hidden', padding: 0 }}>
    <Skeleton width="100%" height={160} radius={0} />
    <div style={{ padding: '1.25rem' }}>
      <Skeleton width="85%" height={18} style={{ marginBottom: 8 }} />
      <Skeleton height={36} style={{ marginBottom: 12 }} />
      <Skeleton width="45%" height={14} />
    </div>
  </div>
);
