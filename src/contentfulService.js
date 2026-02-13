import { createClient } from 'contentful';

const client = createClient({
  space: '1qqbho72u9he',
  accessToken: 'Sm_Udpakuh0YPu3Xt4YSrYMn2LKRGfNqZgJN67bSqlU',
});

export const getToDoListProducts = async () => {
  try {
    const entries = await client.getEntries({
      content_type: 'toDoList',
      select: 'fields.name,fields.description,fields.price,fields.category,fields.image,fields.featured',
    });

    return entries.items.map((item) => ({
      id: item.sys.id,
      name: item.fields.name,
      description: item.fields.description,
      price: item.fields.price,
      category: item.fields.category,
      image: item.fields.image,
      featured: item.fields.featured || false,
    }));
  } catch (error) {
    console.log('Error fetching from Contentful:', error);
    return [];
  }
};
