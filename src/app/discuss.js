/*
f--b---wss---f

1.fronetnd edge websocket 1(getAllPOst.ts,join same post )
2.backend.ts(save comment on post in prisma.ts)
3.websocket.ts(
allPosts:Records<string,Set<websocket>>={postId,f1Id,f2Id}
return allPosts:{postId,postName,allComments:[..allComments,+f2Latest comment]}
)
4.frontend brave websocket 2 


f==>1.getAllPost.tsx,(frontend websocket logic)
b==>2.getAllPost.ts,3.sendComment.ts(save comment on prisma and send data to websocket server )
4.zustandStore.ts
5.websocket.ts




*/