import Button from './Button.jsx';
function Card({title = "Default", buttonText = "check it now" }){
    return (
         
      <div className = "max-w-sm bg-white border border-gray-200 rounded-xl mt-8 shadow overflow-hidden transition-shadow">

        <img  className = "w-full h-48 object-cover" src = "https://cdn.pixabay.com/photo/2015/03/17/02/01/cubes-677092_1280.png" alt="cubes"/>

        <div className = "p-4">
          <h2 className = "text-lg font-semibold text-gray-800">{title} </h2>

          <p className = "mt-2 text-gray-600 text-sm">lorem ipsom
          dolor sit amet consectetur adipisicing elit. Quisquam, quod.
          </p>

          <Button/>

        </div>
      </div>

    )
}
export default Card;

