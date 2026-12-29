import './style.css'
let users;
const UserUrl = 'https://jsonplaceholder.typicode.com/users'
import fetchJson from './fetch';
import addToTemplate from './addToTemplate';


users = await fetchJson(UserUrl)
console.log(users)

interface User {
    id: number;
    name: string;
    phone: string;
    username: string;
    email: string;
    website: string;
    company: Company
}

interface Company {
    name: string;
    catchPhrase: string;
    bs: string;
}


const container = document.getElementById('app');
const template = document.getElementById('user-card-template') as HTMLTemplateElement ;

function createCards(users: User[]) {
    const fragment = document.createDocumentFragment();

    users.forEach(d => {


        const card = template!.content.cloneNode(true) as ParentNode;
        const clicked = card.querySelector('.user-card');

        addToTemplate(card, '.user-intial', d.username[0].toUpperCase())
        addToTemplate(card, '[username]', d.username)
        addToTemplate(card, '.company', `${d.company.name}`)
        addToTemplate(card, '.catchPhrase', `"${d.company.catchPhrase}"`)
        addToTemplate(card, '.bs', d.company.bs)
        addToTemplate(card, '[website]', `${d.website}`)
        addToTemplate(card, '[phone]', `${d.phone}`)
        addToTemplate(card, '[email]', `${d.email}`)

        fragment.append(card)
        clicked?.addEventListener('click', () => {
            window.location.href = `post.html?userId=${d.id}&userName=${d.username}`
        })


    });
    if (container) {
        container.append(fragment);
    }
}

if (users !== undefined) {
    createCards(users)
}