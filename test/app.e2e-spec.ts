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

  afterEach(async () => {
    await app.close();
  });
});
