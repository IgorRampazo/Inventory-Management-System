import styled from 'styled-components';

export const Container = styled.div`
   background: #fff;
   width: 100%;
   max-width: 400px;
   padding: 15px;
   border: 1px solid #cccccc50;
   border-radius: 10px;

   display: flex;
   flex-dirrection: row;
   gap: 30px;

   & img
   {
      width: 200px;
   }
`;

export const Details = styled.div`
   & .name
   {
      font-size: 1.1em;
      font-weight: bold;
   }

   & .price
   {
      font-size: 1em;
      color: green;
   }
`;