export default function Button(prop: {name: string, onClick: () => void}) {
    const{name, onClick}=prop
  return (
    <button onClick={onClick}>{name}</button>
  )
}
