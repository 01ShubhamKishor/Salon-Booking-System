package com.Makeover.Entity;



import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonAlias;

@Entity
@Data
public class Gallary {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

   
    @JsonAlias({"image", "imgUrl", "imageUrl", "photo", "src"})
    private String url;
    
    private Boolean active = true;
}