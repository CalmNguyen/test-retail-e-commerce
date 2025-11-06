"use client";
import * as React from "react";
import { useState, useEffect } from "react";
import { PostHeader } from "./component/PostHeader";
import { PostFilters } from "./component/PostFilters";
import { PostList } from "./component/PostList";
import { PostModal } from "./component/PostModal";
import { BASE_URL } from "@/app/lib/api";
import { toast, ToastContainer } from "react-toastify";
import { blogService } from "@/app/[lang]/service/blogService";
import { uploadService } from "@/app/[lang]/service/uploadService";
import { Post } from "@/app/model/blog.model";
import { LoadingOverlay } from "@/app/BaseComponents/LoadingSpinner";
import { Pagination } from "@/app/BaseComponents/Pagination";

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
  const [statusFilter, setStatusFilter] = useState("-1");
  const [uploadingImage, setUploadingImage] = useState(false);
  const hostUrl = BASE_URL;

  // getBaseFormData không cần re-create mỗi render
  const getBaseFormData = React.useCallback((post?: Partial<Post> | null): Post => {
    const base: Post = {
      Id: 0, Slug: "", Title: "", Summary: "", Content: "", Thumbnail: "",
      ReadTime: "", MetaTitle: "", MetaDescription: "", Tags: "",
      Status: 1, IsActive: true, Language: "en", ParentBlogId: 0,
    };
    if (!post) return base;
    const {
      Id, Slug, Title, Summary, Content, Thumbnail,
      ReadTime, MetaTitle, MetaDescription, Tags,
      Status, IsActive, Language, ParentBlogId
    } = post;

    return {
      ...base,
      ...(Id !== undefined ? { Id } : {}),
      ...(Slug !== undefined ? { Slug } : {}),
      ...(Title !== undefined ? { Title } : {}),
      ...(Summary !== undefined ? { Summary } : {}),
      ...(Content !== undefined ? { Content } : {}),
      ...(Thumbnail !== undefined ? { Thumbnail } : {}),
      ...(ReadTime !== undefined ? { ReadTime } : {}),
      ...(MetaTitle !== undefined ? { MetaTitle } : {}),
      ...(MetaDescription !== undefined ? { MetaDescription } : {}),
      ...(Tags !== undefined ? { Tags } : {}),
      ...(Status !== undefined ? { Status } : {}),
      ...(IsActive !== undefined ? { IsActive } : {}),
      ...(Language !== undefined ? { Language } : {}),
      ...(ParentBlogId !== undefined ? { ParentBlogId } : {}),
    };
  }, []);
  const [formData, setFormData] = useState<Post>(getBaseFormData());

  const fetchPosts = React.useCallback(async () => {
    setLoading(true);
    try {
      const response = await blogService.getListManage(
        currentPage,
        postsPerPage,
        searchTerm,
        statusFilter
      );
      const data = response.data;
      const rows = data?.TotalRows ?? 0;

      setPosts(data?.Data || []);
      setTotalPosts(rows);
      setTotalPages(Math.max(1, Math.ceil(rows / (postsPerPage || 1))));
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  }, [currentPage, postsPerPage, searchTerm, statusFilter]);

  const createPost = async () => {
    try {
      const response = await blogService.create(formData);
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
      const response = await blogService.update(formData);
      if (response.data.Id > 0) {
        toast.success("Cập nhật bài viết thành công!");
        setShowModal(false);
        resetForm();
        fetchPosts();
      }
      else {
        toast.error("Cập nhật bài viết thất bại: " + (response.data?.Message ?? "Lỗi hệ thống"));
      }
    } catch (error) {
      console.error("Error updating post:", error);
    }
  };

  const deletePost = async (postId: number) => {
    if (!confirm("Bạn có chắc chắn muốn xóa bài viết này?")) return;
    try {
      const response = await blogService.delete(postId);
      if (response.data.Id > 0) {
        fetchPosts();
        toast.success("Xóa bài viết thành công!");
      }
      else {
        toast.error("Xóa bài viết thất bại: " + (response.data?.Message ?? "Lỗi hệ thống"));
      }
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  const updatePostStatus = async (postId: number, isActived: boolean) => {
    try {
      const response = await blogService.updatePostStatus(postId, isActived);
      if (response.data.Id > 0) {
        toast.success("Cập nhật trạng thái thành công!");
        fetchPosts();
      }
      else {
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
      const response = await uploadService.image(file);
      const data = response.data;
      if (data.ID > 0) {
        toast.success("Tải ảnh lên thành công!");
        setFormData(prev => ({ ...prev, Thumbnail: Array.isArray(data.Data) && data.Data.length > 0 ? data.Data[0].FileUrl : "" }));
      }
      else {
        toast.error("Tải ảnh lên thất bại: " + (data?.Message ?? "Lỗi hệ thống"));
      }
    } catch (error) {
      console.error("Error uploading image:", error);
    } finally {
      setUploadingImage(false);
    }
  };

  const openCreateModal = (post?: Post | null) => {
    setModalType("create");
    setSelectedPost(null);
    resetForm(post);
    setShowModal(true);
  };

  const openEditModal = (post: Post) => {
    setModalType("edit");
    setSelectedPost(post);
    setFormData({
      Id: post.Id,
      Slug: post.Slug,
      Title: post.Title,
      Summary: post.Summary,
      Content: post.Content,
      Thumbnail: post.Thumbnail,
      ReadTime: post.ReadTime,
      MetaTitle: post.MetaTitle,
      MetaDescription: post.MetaDescription,
      Tags: post.Tags,
      Status: post.Status,
      IsActive: post.IsActive,
      FaqsJson: post.FaqsJson,
      Language: post.Language,
      ParentBlogId: post.ParentBlogId,
    });
    setShowModal(true);
  };

  const resetForm = React.useCallback((post?: Post | null) => {
    setFormData(getBaseFormData(post));
  }, [getBaseFormData]);

  const handlePageChange = React.useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const handleSearch = React.useCallback(() => {
    setCurrentPage(1);
    // KHÔNG gọi fetchPosts() trực tiếp ở đây,
    // vì currentPage vừa đổi -> effect [fetchPosts] sẽ chạy tự động
  }, []);

  const handleStatusFilter = React.useCallback((status: string) => {
    setStatusFilter(status);
    setCurrentPage(1);
  }, []);

  const handleFormDataChange = React.useCallback((data: Partial<Post>) => {
    setFormData(prev => ({ ...prev, ...data }));
  }, []);

  const handleCloseModal = React.useCallback(() => {
    setShowModal(false);
    resetForm();
  }, [resetForm]);

  const handleImageRemove = React.useCallback(() => {
    setFormData(prev => ({ ...prev, Thumbnail: "" }));
  }, []);
  const handleSubmit = () => {
    if (modalType === "create") {
      createPost();
    } else {
      updatePost();
    }
  };
  useEffect(() => {
    fetchPosts();
  }, [currentPage, statusFilter]);

  return (
    <div className="min-h-screen bg-slate-50">
      {loading ? (
        <div className="flex justify-center items-center mt-4">
          <LoadingOverlay isLoading={loading} />
          <span className="ml-2">Processing...</span>
        </div>
      ) : (
        ""
      )}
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
          onCreate={openCreateModal}
          onEdit={openEditModal}
          onDelete={deletePost}
          onStatusChange={updatePostStatus}
        />

        <div className="mt-5">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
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
