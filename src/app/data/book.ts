export type Book = {
  title: string
  author: {
    firstName: string
    lastName: string
  }
  price: number
  category: 'Fiction' | 'Non-Fiction' | 'Science' | 'Technology' | 'Biography' | 'Self-Help' | 'Fantasy' | 'Mystery'
  tags: string[]
  publishedYear: number
  rating: number
  inStock: boolean
}

export const books: Book[] = [
  {
    title: "Old Man's War",
    author: {
      firstName: 'John',
      lastName: 'Scalzi',
    },
    price: 12.99,
    category: 'Science',
    tags: ['sci-fi', 'military', 'space', 'bestseller'],
    publishedYear: 2005,
    rating: 4.2,
    inStock: true
  },
  {
    title: 'The Lock Artist',
    author: {
      firstName: 'Steve',
      lastName: 'Hamilton',
    },
    price: 9.99,
    category: 'Mystery',
    tags: ['crime', 'thriller', 'award-winning'],
    publishedYear: 2010,
    rating: 4.0,
    inStock: true
  },
  {
    title: 'HTML5 & CSS3: The Future of Web Development',
    author: {
      firstName: 'Remy',
      lastName: 'Sharp',
    },
    price: 29.99,
    category: 'Technology',
    tags: ['web development', 'programming', 'frontend', 'beginner-friendly'],
    publishedYear: 2011,
    rating: 4.5,
    inStock: true
  },
  {
    title: 'Right Ho Jeeves',
    author: {
      firstName: 'P.D',
      lastName: 'Woodhouse',
    },
    price: 8.99,
    category: 'Fiction',
    tags: ['classic', 'humor', 'british'],
    publishedYear: 1934,
    rating: 4.3,
    inStock: true
  },
  {
    title: 'The Code of the Wooster',
    author: {
      firstName: 'P.D',
      lastName: 'Woodhouse',
    },
    price: 9.99,
    category: 'Fiction',
    tags: ['classic', 'humor', 'british', 'comedy'],
    publishedYear: 1931,
    rating: 4.1,
    inStock: true
  },
  {
    title: 'Thank You Jeeves',
    author: {
      firstName: 'P.D',
      lastName: 'Woodhouse',
    },
    price: 10.50,
    category: 'Fiction',
    tags: ['classic', 'humor', 'british', 'series'],
    publishedYear: 1934,
    rating: 4.2,
    inStock: true
  },
  {
    title: 'The DaVinci Code',
    author: {
      firstName: 'Dan',
      lastName: 'Brown',
    },
    price: 15.99,
    category: 'Mystery',
    tags: ['thriller', 'conspiracy', 'bestseller'],
    publishedYear: 2003,
    rating: 3.9,
    inStock: true
  },
  {
    title: 'Angels & Demons',
    author: {
      firstName: 'Dan',
      lastName: 'Brown',
    },
    price: 14.99,
    category: 'Mystery',
    tags: ['thriller', 'conspiracy', 'vatican'],
    publishedYear: 2000,
    rating: 4.0,
    inStock: true
  },
  {
    title: 'The Silmarillion',
    author: {
      firstName: 'J.R.R',
      lastName: 'Tolkien',
    },
    price: 19.99,
    category: 'Fantasy',
    tags: ['middle-earth', 'tolkien', 'epic'],
    publishedYear: 1977,
    rating: 4.3,
    inStock: true
  },
  {
    title: 'Syrup',
    author: {
      firstName: 'Max',
      lastName: 'Barry',
    },
    price: 11.99,
    category: 'Fiction',
    tags: ['satire', 'business', 'dark-humor'],
    publishedYear: 1999,
    rating: 3.8,
    inStock: true
  },
  {
    title: 'The Lost Symbol',
    author: {
      firstName: 'Dan',
      lastName: 'Brown',
    },
    price: 16.99,
    category: 'Mystery',
    tags: ['thriller', 'conspiracy', 'washington'],
    publishedYear: 2009,
    rating: 3.9,
    inStock: true
  },
  {
    title: 'The Book of Lies',
    author: {
      firstName: 'Brad',
      lastName: 'Meltzer',
    },
    price: 12.99,
    category: 'Mystery',
    tags: ['thriller', 'historical', 'conspiracy'],
    publishedYear: 2008,
    rating: 4.0,
    inStock: true
  },
  {
    title: 'Lamb',
    author: {
      firstName: 'Christopher',
      lastName: 'Moore',
    },
    price: 13.50,
    category: 'Fiction',
    tags: ['humor', 'religion', 'satire'],
    publishedYear: 2002,
    rating: 4.4,
    inStock: true
  },
  {
    title: 'Fool',
    author: {
      firstName: 'Christopher',
      lastName: 'Moore',
    },
    price: 12.99,
    category: 'Fiction',
    tags: ['humor', 'shakespeare', 'satire'],
    publishedYear: 2009,
    rating: 4.2,
    inStock: true
  },
  {
    title: 'Incompetence',
    author: {
      firstName: 'Rob',
      lastName: 'Grant',
    },
    price: 9.99,
    category: 'Science',
    tags: ['sci-fi', 'comedy', 'satire'],
    publishedYear: 2003,
    rating: 3.9,
    inStock: true
  },
  {
    title: 'Fat',
    author: {
      firstName: 'Rob',
      lastName: 'Grant',
    },
    price: 11.50,
    category: 'Fiction',
    tags: ['sci-fi', 'comedy', 'dystopian'],
    publishedYear: 2006,
    rating: 3.7,
    inStock: true
  },
  {
    title: 'Colony',
    author: {
      firstName: 'Rob',
      lastName: 'Grant',
    },
    price: 10.99,
    category: 'Science',
    tags: ['sci-fi', 'space', 'adventure'],
    publishedYear: 2012,
    rating: 4.0,
    inStock: true
  },
  {
    title: 'Backwards, Red Dwarf',
    author: {
      firstName: 'Rob',
      lastName: 'Grant',
    },
    price: 14.99,
    category: 'Science',
    tags: ['sci-fi', 'comedy', 'tv-tie-in'],
    publishedYear: 1996,
    rating: 4.3,
    inStock: true
  },
  {
    title: 'The Grand Design',
    author: {
      firstName: 'Stephen',
      lastName: 'Hawking',
    },
    price: 15.99,
    category: 'Science',
    tags: ['physics', 'cosmology', 'non-fiction'],
    publishedYear: 2010,
    rating: 4.2,
    inStock: true
  },
  {
    title: 'The Book of Samson',
    author: {
      firstName: 'David',
      lastName: 'Maine',
    },
    price: 12.50,
    category: 'Fiction',
    tags: ['biblical', 'historical', 'literary'],
    publishedYear: 2006,
    rating: 3.9,
    inStock: true
  },
  {
    title: 'The Preservationist',
    author: {
      firstName: 'David',
      lastName: 'Maine',
    },
    price: 11.99,
    category: 'Fiction',
    tags: ['biblical', 'noah', 'literary'],
    publishedYear: 2004,
    rating: 4.0,
    inStock: true
  },
  {
    title: 'Fallen',
    author: {
      firstName: 'David',
      lastName: 'Maine',
    },
    price: 10.99,
    category: 'Fiction',
    tags: ['biblical', 'adam-and-eve', 'literary'],
    publishedYear: 2005,
    rating: 3.8,
    inStock: true
  },
  {
    title: 'Monster 1959',
    author: {
      firstName: 'David',
      lastName: 'Maine',
    },
    price: 13.50,
    category: 'Fiction',
    tags: ['horror', '1950s', 'monster'],
    publishedYear: 2008,
    rating: 3.7,
    inStock: true
  },
]
