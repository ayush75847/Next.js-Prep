import { comments } from "./data";

export async function GET(request) {
  const searchParams= request.nextUrl.searchParams;
  const query= searchParams.get("query");

  const newComments= query? comments.filter(comm=> comm.comment.includes(query)): comments;

  return Response.json(newComments,{
    status:200
  })
}
