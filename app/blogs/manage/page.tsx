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
import { secureAxiosRequest } from "@/app/utils/secureAxiosRequest";
import { toast, ToastContainer } from "react-toastify";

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
  
  const getBaseFormData = (): PostFormData => {
    return {
      id: 0,
      slug: "",
      title: "",
      summary: "",
      content: "",
      thumbnail: "",
      readTime: "",
      metaTitle: "",
      metaDescription: "",
      tags: "",
      status: 1,
    }
  }
  const [formData, setFormData] = useState<PostFormData>(getBaseFormData());

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await secureAxiosRequest<any>(
        `${hostUrl}/api/blogs/getlistManage?page=${currentPage}&limit=${postsPerPage}&search=${searchTerm}&status=${statusFilter}`
      );
      setPosts(response.data.Data || []);
      setTotalPages(response.data.TotalPages || 1);
      setTotalPosts(response.data.TotalPosts || 1);
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const createPost = async () => {
    try {
      const response = await secureAxiosRequest(`${hostUrl}/api/blogs/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        data: JSON.stringify(formData),
      });
      if (response.data.Id > 0) {
        setShowModal(false);
        resetForm();
        fetchPosts();
        toast.success("Tạo bài viết thành công!");
      }
    } catch (error) {
      console.error("Error creating post:", error);
    }
  };

  const updatePost = async () => {
    if (!selectedPost) return;
    try {
      const response = await secureAxiosRequest(`${hostUrl}/api/blogs/update`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        data: JSON.stringify(formData),
      });
      if (response.data.Id > 0) {
        toast.success("Cập nhật bài viết thành công!");
        setShowModal(false);
        resetForm();
        fetchPosts();
      }
      else{
        toast.error("Cập nhật bài viết thất bại: " + (response.data?.Message ?? "Lỗi hệ thống"));
      }
    } catch (error) {
      console.error("Error updating post:", error);
    }
  };

  const deletePost = async (postId: number) => {
    if (!confirm("Bạn có chắc chắn muốn xóa bài viết này?")) return;
    try {
      const response = await secureAxiosRequest(`${hostUrl}/api/Blogs/Delete`, {
        method: "POST",
        data: { Id: postId }
      });
      if (response.data.Id > 0) {
        fetchPosts();
      }
      else{
        alert("Xóa bài viết thất bại: " + (response.data?.Message ?? "Lỗi hệ thống"));
      }
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  const updatePostStatus = async (postId: number, isActived: boolean) => {
    try {
      const response = await secureAxiosRequest(`${hostUrl}/api/blogs/ChangeStatus`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        data: {
          Id: postId,
          IsActive: isActived,
        },
      });
      if (response.data.Id > 0) {
        toast.success("Cập nhật trạng thái thành công!");
        fetchPosts();
      }
      else{
        toast.error("Cập nhật trạng thái thất bại: " + (response.data?.Message ?? "Lỗi hệ thống"));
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
      const response = await secureAxiosRequest(`${hostUrl}/api/UploadFile/Image`, {
        method: "POST",
        data: uploadFormData,
      });
      const data = response.data;
      if (data.Data.ID > 0) {
        toast.success("Tải ảnh lên thành công!");
        setFormData(prev => ({ ...prev, thumbnail: data.Data.First().FileUrl }));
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
      id: post.Id,
      slug: post.Slug,
      title: post.Title,
      summary: post.Summary,
      content: post.Content,
      thumbnail: post.Thumbnail,
      readTime: post.ReadTime,
      metaTitle: post.MetaTitle,
      metaDescription: post.MetaDescription,
      tags: post.Tags,
      status: 1,
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData(getBaseFormData());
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
      <ToastContainer position="top-right" autoClose={3000} />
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
