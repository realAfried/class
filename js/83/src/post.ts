import fetchJson from "./fetch";
import addToTemplate from "./addToTemplate";
import './style.css'
const params = new URLSearchParams(window.location.search);
const userId = params.get('userId');
const userName = params.get('userName')
// const app = document.querySelector('#app');
const postsURL = `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
document.title += ` - ${userName}'s blog`
const userHeader = document.querySelector<HTMLElement>('.user-header');
if(userHeader)
    userHeader.innerText = `${userName}'s Blog`

const posts = await fetchJson(postsURL);
console.log(posts)

const container = document.getElementById('post-app');
/** @type {HTMLTemplateElement} */
const template = document.getElementById('post-template')as HTMLTemplateElement;
const commentTemplate = document.getElementById('comment-template') as HTMLTemplateElement;
interface Posts{
    title: string;
    body: string;
    id: number;
}


function createPosts(posts: Posts[]) {
    const fragment = document.createDocumentFragment();

    posts.forEach(p => {
        /** @type {DocumentFragment} */
        const card = template.content.cloneNode(true) as ParentNode;
        const clicked = card.querySelector<HTMLButtonElement>('.commentsBtn');
        const comment = card.querySelector('.comments')
        let commentsShown = false;

        addToTemplate(card, '.postTitle', p.title)
        addToTemplate(card, '.post', p.body)
        // addToTemplate(card, '[post]', p.body)
        fragment.append(card)
        clicked!.addEventListener('click', async () => {
            if (!commentsShown) {
                const commentsURL = `https://jsonplaceholder.typicode.com/comments?postId=${p.id}`
                clicked!.disabled = true;
                const comments = await fetchJson(commentsURL);
                clicked!.disabled = false;
                console.log(comments);

                if (comments) {
                    clicked!.innerText = 'Hide Comments'
                    commentsShown = !commentsShown
                    comment!.append(createComments(comments));
                }
            } else {
                commentsShown = !commentsShown;
                clicked!.innerText = 'Show Comments';
                comment!.innerHTML = '';
            }
        })
    });
    container!.append(fragment);
}

if (posts !== undefined) {
    createPosts(posts)
}

interface Comments{
    name: string;
    body: string;
    email: string;
}

function createComments(comments: Comments[]) {
    const fragment = document.createDocumentFragment();

    comments.forEach(c => {
        const card = commentTemplate!.content.cloneNode(true) as ParentNode;
        addToTemplate(card, '.name-comment', c.name)
        addToTemplate(card, '.body-comment', c.body)
        addToTemplate(card, '.email-comment', `From: ${c.email}`)
        fragment.append(card)
    })

    return fragment;
}
