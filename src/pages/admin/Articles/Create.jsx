import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save, ArrowLeft } from "lucide-react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import InputField from "../../../components/InputField";
import { Helmet } from "react-helmet";

const ArticleForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const quillRef = useRef(null);

  const [article, setArticle] = useState({
    title: "",
    content: "",
    category: "",
    status: "draft",
  });

  const [isLoading, setIsLoading] = useState(true);

  // Load draft only once when component mounts
  useEffect(() => {
    if (!id) {
      const saved = localStorage.getItem("articleDraft");
      if (saved) {
        try {
          setArticle(JSON.parse(saved));
          setIsLoading(false);
        } catch (err) {
          console.error("Failed to parse draft:", err);
          setIsLoading(false);
        }
      }
    }
  }, [id]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setArticle((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleContentChange = useCallback((value) => {
    setArticle((prev) => ({ ...prev, content: value }));
  }, []);

  // Memoized image upload handler
  const handleImageUpload = useCallback(() => {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");
    input.click();

    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;

      const formData = new FormData();
      formData.append("files", file);

      try {
        const res = await fetch("http://localhost:1337/api/upload", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        const imageUrl = data?.[0]?.url;
        const quill = quillRef.current?.getEditor();
        const range = quill?.getSelection(true);

        if (range && imageUrl) {
          quill.insertEmbed(range.index, "image", imageUrl);
        }
      } catch (err) {
        console.error("Upload gagal:", err);
      }
    };
  }, []);

  const modules = useMemo(
    () => ({
      toolbar: {
        container: [[{ header: [1, 2, 3, false] }], ["bold", "italic", "underline", "strike"], ["blockquote", "code-block"], [{ list: "ordered" }, { list: "bullet" }], ["link", "image"], ["clean"]],
        handlers: {
          image: handleImageUpload,
        },
      },
    }),
    [handleImageUpload]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (!id) {
        localStorage.setItem("articleDraft", JSON.stringify(article));
      }

      await new Promise((resolve) => setTimeout(resolve, 800));

      navigate("/admin/articles");
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="px-6 py-2">
      <Helmet>
        <title>{"| Buat Artikel Baru"}</title>
        <meta name="description" content={"Form untuk membuat artikel baru"} />
      </Helmet>

      <div className="mb-6 gap-2">
        <div className="flex items-center">
          <button onClick={() => navigate("/admin/articles")} className="mr-4 text-gray-600 hover:text-gray-800" type="button">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold text-gray-800">{"Buat Artikel Baru"}</h1>
        </div>
        <div className="ml-[36px]">
          <p className="text-gray-600 mt-1">{"Mulai membuat artikel baru untuk dibagikan kepada pembaca Anda"}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        {isLoading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="b">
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

              <div className="quill-container">
                <label className="block text-sm font-medium text-gray-700 mb-1">Konten</label>
                <ReactQuill ref={quillRef} theme="snow" value={article.content} onChange={handleContentChange} modules={modules} className="bg-white" preserveWhitespace />
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button className="btn-secondary" onClick={() => navigate("/admin/articles")} type="button">
                Cancel
              </button>
              <button type="submit" disabled={isLoading} className="btn-primary flex items-center">
                <Save size={18} className="mr-2" />
                {isLoading ? "Menyimpan..." : "Simpan"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ArticleForm;
