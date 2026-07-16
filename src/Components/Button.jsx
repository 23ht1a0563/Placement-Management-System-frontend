function Button({text, onClick}) {
  return (
    <button onClick={onClick} style={{background: '#2563eb', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer'}}>
      {text}
    </button>
  )
}
export default Button