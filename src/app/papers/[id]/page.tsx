type Props = { params: { id: string } };

export default function PaperDetailPage({ params }: Props) {
  return <main className="p-10">Paper ID: {params.id}</main>;
}
