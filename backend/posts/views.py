from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

posts = [
    {
        "id": 1,
        "title": "Hello World",
        "body": "My first post"
    }
]


@api_view(['GET', 'POST'])
def post_list(request):

    if request.method == 'GET':
        return Response(posts)

    if request.method == 'POST':

        data = request.data

        new_post = {
            "id": len(posts) + 1,
            "title": data.get("title"),
            "body": data.get("body")
        }

        posts.append(new_post)

        return Response(
            new_post,
            status=status.HTTP_201_CREATED
        )


@api_view(['DELETE'])
def delete_post(request, post_id):

    global posts

    post = next(
        (p for p in posts if p["id"] == post_id),
        None
    )

    if not post:
        return Response(
            {"error": "Post not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    posts = [p for p in posts if p["id"] != post_id]

    return Response(
        {"message": "Deleted"},
        status=status.HTTP_200_OK
    )