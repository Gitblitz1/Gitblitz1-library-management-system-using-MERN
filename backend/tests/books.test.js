const request = require('supertest');
const app = require('../server');
const User = require('../models/User');
const Book = require('../models/Book');
const { USER_ROLES } = require('../utils/constants');

let adminToken;
let memberToken;
let bookId;

beforeAll(async () => {
    // Create admin user
    const adminUser = await User.create({
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123',
        role: USER_ROLES.ADMIN,
    });

    // Create member user
    const memberUser = await User.create({
        name: 'Member User',
        email: 'member@example.com',
        password: 'password123',
        role: USER_ROLES.MEMBER,
    });

    // Login to get tokens
    const adminLogin = await request(app)
        .post('/api/auth/login')
        .send({
            email: 'admin@example.com',
            password: 'password123',
        });

    const memberLogin = await request(app)
        .post('/api/auth/login')
        .send({
            email: 'member@example.com',
            password: 'password123',
        });

    adminToken = adminLogin.body.token;
    memberToken = memberLogin.body.token;
});

describe('Books API', () => {
    describe('GET /api/books', () => {
        it('should get all books', async () => {
            const res = await request(app).get('/api/books');

            expect(res.statusCode).toEqual(200);
            expect(res.body).toHaveProperty('success', true);
            expect(res.body).toHaveProperty('data');
            expect(Array.isArray(res.body.data)).toBe(true);
        });
    });

    describe('POST /api/books', () => {
        it('should create a new book as admin', async () => {
            const res = await request(app)
                .post('/api/books')
                .set('Authorization', `Bearer ${adminToken}`)
                .send({
                    title: 'Test Book',
                    author: 'Test Author',
                    isbn: '1234567890',
                    publishedYear: 2023,
                    genre: 'Fiction',
                    description: 'Test description',
                    totalCopies: 5,
                });

            expect(res.statusCode).toEqual(201);
            expect(res.body).toHaveProperty('success', true);
            expect(res.body.data).toHaveProperty('title', 'Test Book');
            expect(res.body.data).toHaveProperty('author', 'Test Author');

            bookId = res.body.data._id;
        });

        it('should not create book as member', async () => {
            const res = await request(app)
                .post('/api/books')
                .set('Authorization', `Bearer ${memberToken}`)
                .send({
                    title: 'Test Book 2',
                    author: 'Test Author 2',
                    isbn: '0987654321',
                    publishedYear: 2023,
                });

            expect(res.statusCode).toEqual(403);
        });
    });

    describe('GET /api/books/:id', () => {
        it('should get a single book', async () => {
            const res = await request(app).get(`/api/books/${bookId}`);

            expect(res.statusCode).toEqual(200);
            expect(res.body).toHaveProperty('success', true);
            expect(res.body.data).toHaveProperty('_id', bookId);
        });
    });
});