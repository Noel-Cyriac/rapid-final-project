package com.nc.FinalProject.controller;

import com.nc.FinalProject.dto.FileResponse;
import com.nc.FinalProject.entity.FileEntity;
import com.nc.FinalProject.entity.Users;
import com.nc.FinalProject.repository.UserRepository;
import com.nc.FinalProject.service.FileService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;

@RestController
@RequestMapping("/api/files")
@RequiredArgsConstructor
public class FileController {

    private final FileService fileService;
    private final UserRepository userRepository;

    @PostMapping("/upload")
    public ResponseEntity<?> upload(@RequestParam("file") MultipartFile file, Authentication auth) throws IOException {
        Users user = userRepository.findByEmail(auth.getName()).orElseThrow();
        FileEntity f = fileService.uploadFile(file, user);
        return ResponseEntity.ok(new FileResponse(f.getId(), f.getFileName(), f.getSize(), f.getUploadedAt()));
    }

    @GetMapping("/list")
    public Page<FileResponse> listFiles(Authentication auth,
                                        @RequestParam(defaultValue = "0") int page,
                                        @RequestParam(defaultValue = "10") int size) {

        Users user = userRepository.findByEmail(auth.getName()).orElseThrow();
        return fileService.listFiles(user, PageRequest.of(page, size));
    }

    @GetMapping("/download/{id}")
    public ResponseEntity<byte[]> download(@PathVariable Long id, Authentication auth) throws IOException {

        Users user = userRepository.findByEmail(auth.getName()).orElseThrow();
        FileEntity f = fileService.getFile(id, user);

        File file = new File(f.getFilePath());
        byte[] content = Files.readAllBytes(file.toPath());

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + f.getFileName() + "\"")
                .body(content);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id, Authentication auth) {
        Users user = userRepository.findByEmail(auth.getName()).orElseThrow();
        fileService.deleteFile(id, user);
        return ResponseEntity.ok("File deleted");
    }
}