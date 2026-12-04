package com.Makeover.Config;

import java.security.Key;
import java.util.Base64;
import java.util.Date;

import javax.crypto.spec.SecretKeySpec;

import org.springframework.stereotype.Component;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

@Component
public class JwtUtils {
	
	
	    
	    private final String SECRET = "DivyaMakeoverHazaribagJharkhandSuperSecretKey1234567890DivyaMakeover";
	    private final long EXPIRATION = 1000 * 60 * 60 * 24; // 24 ghante

	    private Key key() {
	        byte[] keyBytes = Base64.getEncoder().encode(SECRET.getBytes());
	        return new SecretKeySpec(keyBytes, SignatureAlgorithm.HS256.getJcaName());
	    }
	    public String generateToken(String userName)
	    {
	    	return Jwts.builder()
	    			.setSubject(userName)
	    			.setIssuedAt(new Date())
	    			.setExpiration(new Date(new Date().getTime()+EXPIRATION))
	    			.signWith(key() ,SignatureAlgorithm.HS256)
	    			.compact();
	    }
	    
	    public String getUserNameFromToken(String token)
	    {
	    	return
	    			Jwts.parserBuilder().
	    			setSigningKey(key()).build().
	    			parseClaimsJws(token).
	    			getBody().
	    			getSubject();
	    }
	    
	    public boolean validateToken(String token) {
	        try { 
	        	getUserNameFromToken(token);
	        	return true; }
	        catch (Exception e) 
	        {
	        	return false; 
	        }
	    }

}
