/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';
import {Video} from '../types';
import {VideoCard} from './VideoCard';

interface VideoGridProps {
  videos: Video[];
  onPlayVideo: (video: Video) => void;
}

/**
 * A component that renders a grid of video cards.
 */
export const VideoGrid: React.FC<VideoGridProps> = ({videos, onPlayVideo}) => {
  if (videos.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-400 text-lg">No videos found.</p>
        <p className="text-gray-500 mt-2">Try adjusting your search query.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} onPlay={onPlayVideo} />
      ))}
    </div>
  );
};
