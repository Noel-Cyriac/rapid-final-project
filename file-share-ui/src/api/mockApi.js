// src/api/mockApi.js

let mockFiles = [
  { id: 1, name: "File1.pdf", size: 150 * 1024 * 1024, downloadUrl: "#", shared: false }, // 150 MB
  { id: 2, name: "Photo.png", size: 50 * 1024 * 1024, downloadUrl: "#", shared: true },   // 50 MB
];

// Mock login
export const loginMock = ({ email, password }) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email && password) {
        resolve({ token: "mock-token" });
      } else {
        reject("Invalid credentials");
      }
    }, 500);
  });

// Mock file list
export const getFilesMock = () =>
  new Promise((resolve) => setTimeout(() => resolve(mockFiles), 300));

// Mock storage usage
export const getStorageUsageMock = () =>
  new Promise((resolve) => {
    const totalUsed = mockFiles.reduce((acc, f) => acc + f.size, 0);
    resolve({ used: totalUsed, total: 1024 * 1024 * 1024 }); // 1 GB limit
  });

// Mock upload
export const uploadFilesMock = (files) =>
  new Promise((resolve, reject) => {
    const totalUsed = mockFiles.reduce((acc, f) => acc + f.size, 0);
    const uploadSize = files.reduce((acc, f) => acc + f.size, 0);

    if (totalUsed + uploadSize > 1024 * 1024 * 1024) {
      reject("Storage limit exceeded!"); // 1 GB limit
    } else {
      files.forEach((f) =>
        mockFiles.push({
          id: mockFiles.length + 1,
          name: f.name,
          size: f.size,
          downloadUrl: "#",
          shared: false,
        })
      );
      setTimeout(() => resolve("success"), 300);
    }
  });

// Mock delete
export const deleteFileMock = (id) =>
  new Promise((resolve) => {
    mockFiles = mockFiles.filter((f) => f.id !== id);
    setTimeout(() => resolve("deleted"), 200);
  });
