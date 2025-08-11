// src/pages/admin/Articles/Edit.jsx
import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save, ArrowLeft } from "lucide-react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { Helmet } from "react-helmet";
import InputField from "../../../components/InputField";

const ArticleEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const quillRef = useRef(null);

  const [article, setArticle] = useState({
    title: "",
    content: "",
    category: "",
    status: "draft",
    featuredImage: null,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // Simulate API fetch
    const fetchArticle = async () => {
      try {
        const mockArticle = {
          id,
          title: "Sample Article Title",
          content: "<p>Sample article content</p>",
          category: "Technology",
          status: "published",
          createdAt: "2023-01-01",
        };

        setTimeout(() => {
          setArticle(mockArticle);
          setIsLoading(false);
        }, 800);
      } catch (e) {
        console.error("Failed to load article", e);
        setIsLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setArticle((prev) => ({ ...prev, [name]: value }));
  };

  const handleContentChange = (content) => {
    setArticle((prev) => ({ ...prev, content }));
  };

  const handleImageUpload = useCallback(() => {
    // Image upload implementation
  }, []);

  const modules = {
    toolbar: {
      container: [[{ header: [1, 2, 3, false] }], ["bold", "italic", "underline", "strike"], ["blockquote", "code-block"], [{ list: "ordered" }, { list: "bullet" }], ["link", "image"], ["clean"]],
      handlers: {
        image: handleImageUpload,
      },
    },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      navigate("/admin/articles");
    }, 1000);
  };


  return (
    <div className="px-6 py-2">
      <Helmet>
        <title>{"| Edit Artikel"}</title>
        <meta name="description" content={"Edit artikel yang sudah ada"} />
      </Helmet>

      <div className="mb-6 gap-2">
        <div className="flex items-center">
          <button onClick={() => navigate("/admin/articles")} className="mr-4 text-gray-600 hover:text-gray-800" type="button">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold text-gray-800">{"Edit Artikel"}</h1>
        </div>
        <div className="ml-[36px]">
          <p className="text-gray-600 mt-1">{"Perbarui konten artikel Anda dengan informasi terbaru"}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        {isLoading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-6 mb-6">
              <InputField label="Judul Artikel" name="title" value={article.title} onChange={handleChange} required />

              <InputField label="Kategori" name="category" value={article.category} onChange={handleChange} required />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select name="status" value={article.status} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Konten</label>
                <ReactQuill ref={quillRef} theme="snow" value={article.content} onChange={handleContentChange} modules={modules} className="bg-white" />
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button type="button" onClick={() => navigate("/admin/articles")} className="btn-secondary">
                Cancel
              </button>
              <button type="submit" disabled={isSaving} className="btn-primary flex items-center">
                <Save size={18} className="mr-2" />
                {isSaving ? "Menyimpan..." : "Simpan"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ArticleEdit;
