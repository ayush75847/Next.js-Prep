import { comments } from "../data";

export async function GET(req, { params }) {
  const { id } = await params;
  const comment = comments.find((comment) => comment.id === parseInt(id));
  return Response.json(comment);
}

export async function POST(req) {
  const receivedComment = await req.json();

  const newComment = {
    id: comments.length + 1,
    comment: receivedComment.comment,
  };

  comments.push(newComment);

  return Response.json(newComment, {
    status: 201,
  });
}

export async function PATCH(req, { params }) {
  const { id } = await params;
  const data = await req.json();

  const comment = comments.find((comment) => comment.id === parseInt(id));
  comment.comment = data.comment;

  return Response.json(comment, {
    status: 200,
  });
}

export async function DELETE(req, { params }) {
  const { id } = await params;
  const idx = comments.findIndex((comment) => comment.id === parseInt(id));
  const comment = comments[idx];

  comments.splice(idx, 1);

  return Response.json(comment, {
    status: 200,
  });
}
