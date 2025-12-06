import center from './images/center.jpg'
import sofi from './images/sofi.webp'
import statuet from './images/statuet.webp'
import kapusta from './images/kapusta.jpg'


const image_style = {
    width: '320px',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginRight: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.12)'
  };

function App() {

  const style_text={
    color: "green"
  };

  const city_style = {
    color: "pink",
  };

  

  return (
    <div>
      <h1 style={city_style}>Київ</h1>
      <h2 style={style_text}>Рік заснування: {<GetYeat></GetYeat>}</h2>
      <div>
          <img src={center} alt="center" style={image_style} />
          <img src={sofi} alt="sofi" style={image_style} />
          <img src={statuet} alt="statuet" style={image_style} />
      </div>

    <GetFavoriteBoor></GetFavoriteBoor>
    <GetRecepie></GetRecepie>
    <GreetingCard name="Alex"></GreetingCard>

    </div>
  );
}

function GetYeat() {
  return 489
}

function GetFavoriteBoor() {
  const book_title = {
    color: '#7b2cbf',
    background: '#f3e8ff',
    padding: '8px 12px',
    borderRadius: '6px',
    display: 'inline-block',
    fontWeight: 700,
    marginBottom: '10px'
  }

  const book_container = {
    maxWidth: '420px',
    padding: '14px',
    borderRadius: '10px',
    background: '#fff',
    boxShadow: '0 6px 18px rgba(16,24,40,0.08)',
    border: '1px solid rgba(99,102,241,0.06)',
    marginTop: '18px'
  }

  const book_div_style = {
    marginTop: '10px',
    lineHeight: 1.5,
    color: '#111827'
  }

  const book_list_style = {
    paddingLeft: '18px',
    marginTop: '8px'
  }

  const book_item_style = {
    marginBottom: '6px'
  }

  return (
    <div style={book_container}>
      <p style={book_title}>Книга (Доп завдання)</p>

      <div id="book_div" style={book_div_style}>
        <p style={{margin: 0, fontWeight: 600}}>Назва: C# in Depth</p>
        <ul style={book_list_style}>
          <li style={book_item_style}>Автор: Jon Skeet</li>
          <li style={book_item_style}>Жанр: Studying</li>
          <li style={book_item_style}>Кількість сторінок: 528</li>
        </ul>
      </div>
    </div>
  );
}

function GetRecepie() {
  const recipe_container = {
    maxWidth: '760px',
    padding: '16px',
    borderRadius: '10px',
    background: '#fff',
    boxShadow: '0 8px 24px rgba(15,23,42,0.06)',
    border: '1px solid rgba(0,0,0,0.05)',
    marginTop: '20px'
  }

  const recipe_title = {
    margin: 0,
    fontSize: '18px',
    fontWeight: 700,
    color: '#0f766e'
  }

  const ingredients_header = {
    margin: '8px 0 6px',
    fontSize: '16px',
    color: '#075985'
  }

  const ingredients_wrapper = {
    display: 'flex',
    gap: '16px',
    alignItems: 'flex-start',
    flexWrap: 'wrap'
  }

  const ingredients_list = {
    paddingLeft: '18px',
    margin: 0,
    minWidth: '260px'
  }

  const ingredient_item = {
    marginBottom: '6px'
  }

  return (
    <div style={recipe_container}>
      <p style={recipe_title}>Рецепт (Доп завдання)</p>
      <h3 style={ingredients_header}>Інгредієнти</h3>

      <div style={ingredients_wrapper}>
        <ul style={ingredients_list}>
          <li style={ingredient_item}>10 кг білокачанної капусти</li>
          <li style={ingredient_item}>5-6 ст. л. солі з гіркою (орієнтовно 100-120 г)</li>
          <li style={ingredient_item}>3 ст. л. цукру</li>
          <li style={ingredient_item}>3 середніх моркви (450-500 г)</li>
        </ul>
        <img src={kapusta} alt="kapusta" style={image_style} />
      </div>
    </div>
  );
}

function GreetingCard({ name }) {
  const card = {
    maxWidth: '420px',
    padding: '12px',
    borderRadius: '10px',
    background: '#fff7ed',
    border: '1px solid rgba(249,115,22,0.12)',
    boxShadow: '0 6px 18px rgba(15,23,42,0.06)',
    marginTop: '18px'
  }

  const title = {
    margin: 0,
    fontSize: '14px',
    color: '#c2410c',
    fontWeight: 700
  }

  const message = {
    marginTop: '8px',
    fontSize: '16px',
    color: '#092241'
  }

  return (
    <div style={card}>
      <p style={title}>GreetingCard (Доп завдання)</p>
      <div>
        <p style={message}>Привіт, {name}!</p>
      </div>
    </div>
  );
}


export default App;