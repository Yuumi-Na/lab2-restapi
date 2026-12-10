import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, VersioningType } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.enableVersioning({ type: VersioningType.URI });
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('filters bookings by room and date together', () => {
    return request(app.getHttpServer())
      .get('/v1/bookings?room=R301&date=2026-12-01')
      .expect(200)
      .expect((response) => {
        expect(response.body.data).toHaveLength(1);
        expect(response.body.data[0].id).toBe(1);
        expect(response.body.meta).toEqual({
          page: 1,
          limit: 10,
          total: 1,
          totalPages: 1,
        });
      });
  });

  it('rejects a non-string bookedBy when creating a booking', () => {
    return request(app.getHttpServer())
      .post('/v1/bookings')
      .send({
        room: 'R301',
        bookedBy: 42,
        date: '2026-12-10',
        startHour: 10,
        hours: 2,
      })
      .expect(400)
      .expect((response) => {
        expect(response.body.statusCode).toBe(400);
        expect(response.body.message).toBe('bookedBy ต้องยาว 1 ถึง 80 ตัวอักษร');
      });
  });

  it('rejects a non-string bookedBy when updating a booking', () => {
    return request(app.getHttpServer())
      .patch('/v1/bookings/1')
      .send({ bookedBy: 42 })
      .expect(400)
      .expect((response) => {
        expect(response.body.statusCode).toBe(400);
        expect(response.body.message).toBe('bookedBy ต้องยาว 1 ถึง 80 ตัวอักษร');
      });
  });

  it('supports the booking list, search, and CRUD routes', async () => {
    const server = app.getHttpServer();

    const list = await request(server).get('/v1/bookings?page=1&limit=4').expect(200);
    expect(list.body.data).toHaveLength(4);
    expect(list.body.meta.total).toBe(10);

    const search = await request(server).get('/v1/bookings/search?q=สมชาย').expect(200);
    expect(search.body.data.map((item: { id: number }) => item.id)).toEqual([1, 7]);
    await request(server).get('/v1/bookings/1').expect(200);

    const created = await request(server)
      .post('/v1/bookings')
      .send({
        room: 'R302',
        bookedBy: 'Test User',
        date: '2026-12-10',
        startHour: 10,
        hours: 2,
      })
      .expect(201);
    expect(created.body.id).toBe(11);

    const updated = await request(server)
      .patch('/v1/bookings/11')
      .send({ hours: 3 })
      .expect(200);
    expect(updated.body.hours).toBe(3);

    await request(server).delete('/v1/bookings/11').expect(204);
    const missing = await request(server).get('/v1/bookings/11').expect(404);
    expect(missing.body.statusCode).toBe(404);
  });

  it('supports the equipment list, filters, search, and CRUD routes', async () => {
    const server = app.getHttpServer();

    const list = await request(server).get('/v1/equipments?page=1&limit=4').expect(200);
    expect(list.body.data).toHaveLength(4);
    expect(list.body.meta.total).toBe(10);

    const filtered = await request(server)
      .get('/v1/equipments?type=camera&status=available')
      .expect(200);
    expect(filtered.body.data.map((item: { id: number }) => item.id)).toEqual([1, 9]);

    const search = await request(server).get('/v1/equipments/search?q=SONY').expect(200);
    expect(search.body.data.map((item: { id: number }) => item.id)).toEqual([1]);
    await request(server).get('/v1/equipments/2').expect(200);

    const created = await request(server)
      .post('/v1/equipments')
      .send({
        name: 'Test Equipment',
        type: 'camera',
        status: 'available',
        pricePerDay: 100,
        year: 2567,
      })
      .expect(201);
    expect(created.body.id).toBe(11);

    const updated = await request(server)
      .patch('/v1/equipments/11')
      .send({ status: 'borrowed' })
      .expect(200);
    expect(updated.body.status).toBe('borrowed');

    await request(server).delete('/v1/equipments/11').expect(204);
    const missing = await request(server).get('/v1/equipments/11').expect(404);
    expect(missing.body.statusCode).toBe(404);
  });

  it('rejects an equipment name that is not a string', () => {
    return request(app.getHttpServer())
      .post('/v1/equipments')
      .send({
        name: 123,
        type: 'camera',
        status: 'available',
        pricePerDay: 100,
        year: 2567,
      })
      .expect(400)
      .expect((response) => {
        expect(response.body.statusCode).toBe(400);
        expect(response.body.message).toBe('name ต้องยาว 1 ถึง 120 ตัวอักษร');
      });
  });

  it('supports the menu list, filters, search, and CRUD routes', async () => {
    const server = app.getHttpServer();

    const list = await request(server).get('/v1/menus?page=1&limit=4').expect(200);
    expect(list.body.data).toHaveLength(4);
    expect(list.body.meta.total).toBe(10);

    const filtered = await request(server)
      .get('/v1/menus?shop=ร้านป้าศรีตามสั่ง&maxPrice=50')
      .expect(200);
    expect(filtered.body.data.map((item: { id: number }) => item.id)).toEqual([1, 9]);

    const search = await request(server).get('/v1/menus/search?q=ป้าศรี').expect(200);
    expect(search.body.data.map((item: { id: number }) => item.id)).toEqual([1, 5, 9]);
    await request(server).get('/v1/menus/1').expect(200);

    const created = await request(server)
      .post('/v1/menus')
      .send({
        name: 'Test Menu',
        shop: 'Test Shop',
        category: 'rice',
        price: 45,
        spicyLevel: 1,
      })
      .expect(201);
    expect(created.body.id).toBe(11);

    const updated = await request(server)
      .patch('/v1/menus/11')
      .send({ price: 50 })
      .expect(200);
    expect(updated.body.price).toBe(50);

    await request(server).delete('/v1/menus/11').expect(204);
    const missing = await request(server).get('/v1/menus/11').expect(404);
    expect(missing.body.statusCode).toBe(404);
  });

  it('rejects a menu shop that is not a string', () => {
    return request(app.getHttpServer())
      .post('/v1/menus')
      .send({
        name: 'Test Menu',
        shop: 123,
        category: 'rice',
        price: 45,
        spicyLevel: 1,
      })
      .expect(400)
      .expect((response) => {
        expect(response.body.statusCode).toBe(400);
        expect(response.body.message).toBe('shop ต้องยาว 1 ถึง 60 ตัวอักษร');
      });
  });

  afterEach(async () => {
    await app.close();
  });
});
