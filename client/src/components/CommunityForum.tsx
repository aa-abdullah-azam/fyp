import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { forumPosts } from "../data/mockData";

export default function CommunityForum() {
  const [posts] = useState(forumPosts);

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'grammar':
        return 'bg-primary/10 text-primary';
      case 'speaking':
        return 'bg-secondary/10 text-secondary';
      case 'vocabulary':
        return 'bg-warning/10 text-warning';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Recent Discussions</h3>
          <Button className="btn-primary">
            <i className="fas fa-plus mr-2"></i>New Discussion
          </Button>
        </div>

        <div className="space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div className="flex items-start space-x-4">
                <img
                  src={post.avatar}
                  alt={post.author}
                  className="w-10 h-10 rounded-full"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-semibold text-gray-900">{post.author}</h4>
                    <span className="text-sm text-gray-500">{post.timestamp}</span>
                    <span className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(post.category)}`}>
                      {post.category}
                    </span>
                  </div>
                  <h5 className="font-medium text-gray-900 mb-2">{post.title}</h5>
                  <p className="text-gray-600 text-sm mb-3">{post.content}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="flex items-center space-x-1">
                      <i className="fas fa-reply"></i>
                      <span>{post.replies} replies</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <i className="fas fa-heart"></i>
                      <span>{post.likes} likes</span>
                    </span>
                    <button className="text-primary hover:text-primary/80">
                      View Discussion
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <button className="text-primary hover:text-primary/80 font-medium">
            View All Discussions <i className="fas fa-arrow-right ml-1"></i>
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
