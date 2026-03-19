package com.nc.FinalProject.service;

import com.nc.FinalProject.dto.FileResponse;
import com.nc.FinalProject.entity.FileEntity;
import com.nc.FinalProject.entity.Users;
import com.nc.FinalProject.repository.FileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class FileService {

    private final FileRepository fileRepository;

    @Value("${file.storage.location}")
    private String uploadDir;

    public FileEntity uploadFile(MultipartFile multipartFile, Users user) throws IOException {
        if (multipartFile.getSize() > 100 * 1024 * 1024) // 100 MB limit
            throw new RuntimeException("File exceeds 100 MB");

        // Create folder if not exists
        File dir = new File(uploadDir);
        if (!dir.exists()) dir.mkdirs();

        String path = uploadDir + File.separator + System.currentTimeMillis() + "_" + multipartFile.getOriginalFilename();
        File file = new File(path);
        multipartFile.transferTo(file);

        FileEntity fileEntity = FileEntity.builder()
                .fileName(multipartFile.getOriginalFilename())
                .filePath(path)
                .size(multipartFile.getSize())
                .uploadedAt(LocalDateTime.now())
                .owner(user)
                .build();

        return fileRepository.save(fileEntity);
    }

    public Page<FileResponse> listFiles(Users user, Pageable pageable) {
        return fileRepository.findByOwner(user, pageable)
                .map(f -> new FileResponse(f.getId(), f.getFileName(), f.getSize(), f.getUploadedAt()));
    }

    public FileEntity getFile(Long fileId, Users user) {
        return fileRepository.findById(fileId)
                .filter(f -> f.getOwner().getId().equals(user.getId()))
                .orElseThrow(() -> new RuntimeException("File not found"));
    }

    public void deleteFile(Long fileId, Users user) {
        FileEntity file = getFile(fileId, user);
        new File(file.getFilePath()).delete();
        fileRepository.delete(file);
    }
}