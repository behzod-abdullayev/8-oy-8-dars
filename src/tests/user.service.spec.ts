import { UsersService } from "./../users/users.service";
import { Test } from "@nestjs/testing";
import { getRepositoryToken } from "@nestjs/typeorm";
import { User } from "./../users/entities/user.entity";
import { NotFoundException } from "@nestjs/common";
const mockRepo = () => ({
  create: jest.fn(),
  save: jest.fn(),
  findOne: jest.fn(),
  find: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
});

describe("UsersService", () => {
  let service: UsersService;
  let repo: any;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [UsersService, { provide: getRepositoryToken(User), useFactory: mockRepo }],
    }).compile();

    service = module.get(UsersService);
    repo = module.get(getRepositoryToken(User));
  });

  it("create user", async () => {
    const dto = { name: "aziz", email: "aziz@gmail.com" };

    repo.create.mockReturnValue(dto);
    repo.save.mockResolvedValue({ id: 1, ...dto });

    expect(await service.create(dto)).toEqual({ id: 1, ...dto });
  });

  it("find all user", async () => {
    const users = [{ id: 1, name: "aziz", email: "aziz@gmail.com" }];

    repo.find.mockResolvedValue(users);

    expect(await service.findAll()).toHaveLength(1);
  });

  it("find one user", async () => {
    const user = { id: 1, name: "aziz", email: "aziz@gmail.com" };

    repo.findOne.mockResolvedValue(user);

    expect(await service.findOne(1)).toEqual(user);
  });

  it("throw error", async () => {
    repo.findOne.mockResolvedValue(null);

    await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
  });

  it("update user", async () => {
    const exists = { id: 1, name: "aziz", email: "aziz@gmail.com" };
    const updated = { id: 1, name: "azizbek", email: "aziz@gmail.com" };

    repo.findOne.mockResolvedValue(exists);
    repo.save.mockResolvedValue(updated);

    expect(await service.update(1, { name: "azizbek" })).toEqual(updated);
  });

  it("delete user", async () => {
    const exists = { id: 1, name: "aziz", email: "aziz@gmail.com" };

    repo.findOne.mockResolvedValue(exists);
    repo.remove.mockResolvedValue(exists);

    expect(await service.remove(1)).toEqual(exists);
  });
});
