"use client";
import * as React from "react";
import { useState, useEffect } from "react";
import { Post, PostFormData, PostsResponse } from "./Post/types";
import { PostHeader } from "./Post/PostHeader";
import { PostFilters } from "./Post/PostFilters";
import { PostList } from "./Post/PostList";
import { Pagination } from "./Post/Pagination";
import { PostModal } from "./Post/PostModal";
import { BASE_URL } from "@/app/lib/api";

export default function PostManagement() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalPosts, setTotalPosts] = useState(0);
  const [postsPerPage, setPostsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<"create" | "edit">("create");
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [uploadingImage, setUploadingImage] = useState(false);
  const hostUrl = BASE_URL;
  const [formData, setFormData] = useState<PostFormData>({
    slug: "",
    title: "",
    summary: "",
    thumbnail: "",
    readTime: "",
    metaTitle: "",
    metaDescription: "",
    tags: "",
    status: "draft",
  });

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `${hostUrl}/api/blogs/getlist?page=${currentPage}&limit=${postsPerPage}&search=${searchTerm}&status=${statusFilter}`
      );
      const data: PostsResponse = await response.json();
      setPosts(data.Data || []);
      setTotalPages(data.totalPages || 1);
      setTotalPosts(data.totalPosts || 1);
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const createPost = async () => {
    try {
      const response = await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setShowModal(false);
        resetForm();
        fetchPosts();
      }
    } catch (error) {
      console.error("Error creating post:", error);
    }
  };

  const updatePost = async () => {
    if (!selectedPost) return;
    try {
      const response = await fetch(`/api/posts/${selectedPost.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setShowModal(false);
        resetForm();
        fetchPosts();
      }
    } catch (error) {
      console.error("Error updating post:", error);
    }
  };

  const deletePost = async (postId: string) => {
    if (!confirm("Bạn có chắc chắn muốn xóa bài viết này?")) return;
    try {
      const response = await fetch(`/api/posts/${postId}`, {
        method: "DELETE",
      });
      if (response.ok) {
        fetchPosts();
      }
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  const updatePostStatus = async (postId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/posts/${postId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: newStatus,
        }),
      });
      if (response.ok) {
        fetchPosts();
      }
    } catch (error) {
      console.error("Error updating post status:", error);
    }
  };

  const uploadImage = async (file: File) => {
    setUploadingImage(true);
    try {
      const uploadFormData = new FormData();
      uploadFormData.append("image", file);
      const response = await fetch("/api/upload", {
        method: "POST",
        body: uploadFormData,
      });
      const data = await response.json();
      if (response.ok && data.url) {
        setFormData(prev => ({ ...prev, thumbnail: data.url }));
      }
    } catch (error) {
      console.error("Error uploading image:", error);
    } finally {
      setUploadingImage(false);
    }
  };

  const openCreateModal = () => {
    setModalType("create");
    setSelectedPost(null);
    resetForm();
    setShowModal(true);
  };

  const openEditModal = (post: Post) => {
    setModalType("edit");
    setSelectedPost(post);
    setFormData({
      slug: post.slug,
      title: post.title,
      summary: post.summary,
      thumbnail: post.thumbnail,
      readTime: post.readTime,
      metaTitle: post.metaTitle,
      metaDescription: post.metaDescription,
      tags: post.tags,
      status: post.status,
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      slug: "",
      title: "",
      summary: "",
      thumbnail: "",
      readTime: "",
      metaTitle: "",
      metaDescription: "",
      tags: "",
      status: "draft",
    });
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleSearch = () => {
    setCurrentPage(1);
    fetchPosts();
  };

  const handleStatusFilter = (status: string) => {
    setStatusFilter(status);
    setCurrentPage(1);
  };

  const handleFormDataChange = (data: Partial<PostFormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handleSubmit = () => {
    if (modalType === "create") {
      createPost();
    } else {
      updatePost();
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    resetForm();
  };

  const handleImageRemove = () => {
    setFormData(prev => ({ ...prev, thumbnail: "" }));
  };

  useEffect(() => {
    fetchPosts();
  }, [currentPage, statusFilter]);

  return (
    <div className="min-h-screen bg-slate-50">
      <PostHeader onAddPost={openCreateModal} />

      <main className="px-6 py-0 mx-auto my-0 max-w-[1200px]">
        <PostFilters
          searchTerm={searchTerm}
          statusFilter={statusFilter}
          onSearchChange={setSearchTerm}
          onStatusChange={handleStatusFilter}
          onSearch={handleSearch}
        />

        <PostList
          posts={posts}
          loading={loading}
          onEdit={openEditModal}
          onDelete={deletePost}
          onStatusChange={updatePostStatus}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </main>

      <PostModal
        isOpen={showModal}
        modalType={modalType}
        formData={formData}
        uploadingImage={uploadingImage}
        onClose={handleCloseModal}
        onFormDataChange={handleFormDataChange}
        onSubmit={handleSubmit}
        onImageUpload={uploadImage}
        onImageRemove={handleImageRemove}
      />
    </div>
  );
}
