interface DocumentPageProps {
  params: Promise<{ documentid: string }>;
}

const DocumentPage = async ({ params }: DocumentPageProps) => {
  const { documentid } = await params;
  return (
    <div>
      <h1 className="text-7xl bg-blue-400 text-white">
        Document: <span className="font-bold text-red-700">{documentid}</span>
      </h1>
      {/* Add your document content here */}
    </div>
  );
};

export default DocumentPage;
