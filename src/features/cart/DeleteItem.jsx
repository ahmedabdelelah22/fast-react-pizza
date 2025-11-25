import Button from '../../ui/Button';
import { removeFromCart } from './cartSlice';
import { useDispatch } from 'react-redux';

function DeleteItem({ pizzaId }) {
  const dispatch = useDispatch();

 

  return (
    <div>
      <Button type="small" onClick={()=> dispatch(removeFromCart({pizzaId}))}>
        Delete
      </Button>
    </div>
  );
}

export default DeleteItem;

// import { useDispatch } from 'react-redux';
// import Button from '../../ui/Button';
// import { deleteItem } fromhandleRemoveFromCart './cartSlice';

// function DeleteItem({ pizzaId }) {
//   const dispatch = useDispatch();

//   return (
//     <Button type="small" onClick={() => dispatch(deleteItem(pizzaId))}>
//       Delete
//     </Button>
//   );
// }

// export default DeleteItem;

