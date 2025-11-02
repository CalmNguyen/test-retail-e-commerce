"use client";
import * as React from "react";
import { useState, useEffect } from "react";
// import { PostHeader } from "./component/PostHeader";
// import { PostFilters } from "./component/PostFilters";
// import { PostModal } from "./component/PostModal";
import { toast, ToastContainer } from "react-toastify";
import { groupRoleService } from "@/app/[lang]/service/groupRoleService";
import { GroupRoleHeader } from "./component/GroupRoleHeader";
import { GroupRoleList } from "./component/GroupRoleList";
import { GroupRoleModal } from "./component/GroupRoleModal";
import { GroupRole } from "@/app/model/groupRole.mode";
import { LoadingOverlay } from "@/app/BaseComponents/LoadingSpinner";
import { Pagination } from "@/app/BaseComponents/Pagination";

export default function PostManagement() {
  const [posts, setPosts] = useState<GroupRole[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalPosts, setTotalPosts] = useState(0);
  const [postsPerPage, setPostsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<"create" | "edit">("create");
  const [selectedPost, setSelectedPost] = useState<GroupRole | null>(null);

  const getBaseFormData = (): GroupRole => {
    return {
      Id: 0,
      GroupRoleName: "",
      Description: ""
    }
  }
  const [formData, setFormData] = useState<GroupRole>(getBaseFormData());

  const pageSize = 10;
  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await groupRoleService.getList(currentPage, postsPerPage);
      setPosts(response.data.Data || []);
      setTotalPages(response.data.TotalRows / pageSize || 1);
      setTotalPosts(response.data.TotalRows || 1);
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const createPost = async () => {
    try {
      const response = await groupRoleService.create(formData);
      if (response.data.Id > 0) {
        setShowModal(false);
        resetForm();
        fetchPosts();
        toast.success(response.data.Message);
      }
      else
        toast.error(response.data.Message);
    } catch (error) {
      console.error("Error creating post:", error);
    }
  };

  const updatePost = async () => {
    if (!selectedPost) return;
    try {
      const response = await groupRoleService.update(formData);
      if (response.data.Id > 0) {
        toast.success("Cập nhật thành công!");
        setShowModal(false);
        resetForm();
        fetchPosts();
      }
      else {
        toast.error("Cập nhật thất bại: " + (response.data?.Message ?? "Lỗi hệ thống"));
      }
    } catch (error) {
      console.error("Error updating post:", error);
    }
  };

  const deletePost = async (postId: number) => {
    if (!confirm("Bạn có chắc chắn muốn xóa dữ liệu này?")) return;
    try {
      const response = await groupRoleService.delete(postId);
      if (response.data.Id > 0) {
        fetchPosts();
        toast.success("Xóa thành công!");
      }
      else {
        toast.error("Xóa thất bại: " + (response.data?.Message ?? "Lỗi hệ thống"));
      }
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  const openCreateModal = () => {
    setModalType("create");
    setSelectedPost(null);
    resetForm();
    setShowModal(true);
  };

  const openEditModal = (post: GroupRole) => {
    setModalType("edit");
    setSelectedPost(post);
    setFormData({
      Id: post.Id,
      GroupRoleName: post.GroupRoleName,
      Description: post.Description
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData(getBaseFormData());
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleFormDataChange = (data: Partial<GroupRole>) => {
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

  useEffect(() => {
    fetchPosts();
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* <PostHeader onAddPost={openCreateModal} /> */}
      {loading ? (
        <div className="flex justify-center items-center mt-4">
          <LoadingOverlay isLoading={loading} />
          <span className="ml-2">Processing...</span>
        </div>
      ) : (
        ""
      )}
      <main className="px-6 py-0 mx-auto my-0 max-w-[1200px]">
        <GroupRoleHeader onAddPost={openCreateModal} />

        <GroupRoleList
          posts={posts}
          loading={loading}
          onEdit={openEditModal}
          onDelete={deletePost} post={null} />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </main>

      <GroupRoleModal
        isOpen={showModal}
        modalType={modalType}
        formData={formData}
        onClose={handleCloseModal}
        onFormDataChange={handleFormDataChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
